import { copyFile, lstat, mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parse } from 'parse5'

// The same policy applies to bundler output: public/ may have been copied wholesale.
const skipDirectories = new Set([
  'node_modules', 'dist', 'build', 'out', 'coverage', 'test-results', 'playwright-report',
  'src', 'source', 'e2e', 'cypress', '__tests__', '__mocks__', 'fixtures', 'tools', 'server',
])
const nonPublic = /(?:^|[._-])(?:private|secrets?|credentials?|passwords?|api[-_]?keys?|service[-_]?account(?:[-_]?key)?|adminsdk|config|tests?|spec)(?:[._-]|$)/i
const runtime = /\.(?:html?|css|m?js|wasm|webmanifest|avif|webp|jpe?g|png|gif|svg|ico|bmp|woff2?|ttf|otf|eot|mp4|m4a|webm|mp3|ogg|wav|vtt|gltf|glb|bin|ktx2)$/i

function deployable(name, folder) {
  if (/^(?:build|deploy|server|setup|postinstall|gulpfile|gruntfile|rollup|webpack|vite)\.m?js$/i.test(name)) return false
  if (/(?:^|[._-])(?:tokens?|stories)(?:[._-].+)?\.(?:m?js|json)$/i.test(name)) return false
  if (/^(?:package(-lock)?|npm-shrinkwrap|design|tsconfig.*|jsconfig.*)\.json$/i.test(name)) return false
  if (/\.json$/i.test(name)) {
    return /^(?:data|manifest|site)\.json$/i.test(name) || /^(?:assets|data|locales|public)(?:\/|$)/i.test(folder)
  }
  return runtime.test(name) || /^(?:robots\.txt|.*licen[cs]e\.txt|(?:sitemap|feed|rss)\.xml)$/i.test(name)
}

const cssPath = /(\burl\(\s*["']?\s*|@import\s+["']\s*)\/(?![\\/])/gi
const htmlPath = /^([^=]+=\s*["']?\s*)\/(?![\\/])/
// A comma inside a data URL (e.g. base64,/9j...) isn't a candidate boundary.
const srcsetPath = /(^[^=]+=\s*["']?\s*|,\s+|(?<=\d[wxh]),)\/(?![\\/])/g

function rebase(text, pattern, base) {
  return text.replace(pattern, (match, prefix, offset) =>
    text.startsWith(base, offset + prefix.length) ? match : prefix + base)
}

// Patch only the original attribute and style spans. Serializing an entire parsed
// document would also normalize unrelated markup, whitespace and quoted values.
function rebaseHtml(html, base) {
  const edits = []
  function visit(node) {
    const loc = node.sourceCodeLocation
    for (const [key, span] of Object.entries(loc?.attrs ?? {})) {
      if (key === 'style') edits.push([span, cssPath])
      else if (key === 'srcset' || key === 'imagesrcset') edits.push([span, srcsetPath])
      else if (/^(?:src|href|xlink:href|action|formaction|poster)$/.test(key)
        || (key === 'data' && node.tagName === 'object')) edits.push([span, htmlPath])
    }
    if (node.tagName === 'style' && loc?.endTag) {
      edits.push([{ startOffset: loc.startTag.endOffset, endOffset: loc.endTag.startOffset }, cssPath])
    }
    for (const child of node.content?.childNodes ?? node.childNodes ?? []) visit(child)
  }
  visit(parse(html, { sourceCodeLocationInfo: true, scriptingEnabled: false }))
  let result = ''
  let position = 0
  for (const [{ startOffset, endOffset }, pattern] of edits.sort(([a], [b]) => a.startOffset - b.startOffset)) {
    result += html.slice(position, startOffset) + rebase(html.slice(startOffset, endOffset), pattern, base)
    position = endOffset
  }
  return result + html.slice(position)
}

export async function copySite(source, destination, { plain, base }) {
  if (!(await lstat(source)).isDirectory()) throw new Error('Expected a directory containing index.html at ' + source)

  async function walk(folder) {
    const entries = await readdir(join(source, folder), { withFileTypes: true })
    if (!folder && (!entries.some(entry => entry.name === 'index.html' && entry.isFile())
      || !(await readFile(join(source, 'index.html'), 'utf8')).trim())) {
      throw new Error('Missing or empty index.html in ' + source)
    }
    await mkdir(join(destination, folder), { recursive: true })
    for (const entry of entries) {
      const name = entry.name
      if (name.startsWith('.') || nonPublic.test(name)) continue
      const path = join(folder, name)
      if (entry.isDirectory() && !skipDirectories.has(name.toLowerCase())) await walk(path)
      if (!entry.isFile() || !deployable(name, folder)) continue
      const from = join(source, path)
      const to = join(destination, path)
      if (plain && /\.(?:html?|css)$/i.test(name)) {
        const text = await readFile(from, 'utf8')
        await writeFile(to, /\.css$/i.test(name) ? rebase(text, cssPath, base) : rebaseHtml(text, base))
      } else {
        await copyFile(from, to)
      }
    }
  }
  await walk('')
}

// Check what actually made it into the artifact, even with no browser available.
export async function checkAssets(output, base) {
  const site = new URL(base, 'https://local.invalid')
  const files = new Set(await readdir(output, { recursive: true }))
  for (const file of files) {
    if (!/\.(html?|css)$/i.test(file)) continue
    const text = await readFile(join(output, file), 'utf8')
    let context = new URL(file, site)
    const refs = []
    function visit(node) {
      const attrs = Object.fromEntries((node.attrs ?? []).map(attr => [attr.name, attr.value]))
      if (node.tagName === 'base' && attrs.href) context = new URL(attrs.href, context)
      if (node.tagName === 'link' && /\b(stylesheet|icon|preload|modulepreload|manifest)\b/i.test(attrs.rel)) refs.push(attrs.href)
      if (['script', 'img', 'source', 'audio', 'video', 'track'].includes(node.tagName)) refs.push(attrs.src, attrs.poster)
      for (const child of node.childNodes ?? []) visit(child)
    }
    if (file.endsWith('.css')) {
      const css = text.replace(/\/\*[\s\S]*?\*\//g, '')
      for (const match of css.matchAll(/\burl\(\s*["']?([^"'()]+?)["']?\s*\)/gi)) refs.push(match[1])
    } else visit(parse(text))

    for (const ref of refs) {
      if (!ref || ref.startsWith('#')) continue
      const url = new URL(ref, context)
      if (url.origin !== site.origin) continue
      const path = decodeURIComponent(url.pathname.slice(base.length))
      if (!url.pathname.startsWith(base) || !files.has(path)) {
        throw new Error(file + ' references missing asset ' + ref + ' (expected under ' + base + ')')
      }
    }
  }
}
