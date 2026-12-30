import { spawnSync } from 'node:child_process'
import { existsSync, lstatSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'parse5'
import { copySite } from './files.mjs'
import { sharedMedia } from './media.mjs'

export const publicURL = new URL('https://ark-am.github.io/designs/')
const reserved = new Set([
  'assets', 'bin', 'build', 'cache', 'config', 'coverage', 'dist', 'docs', 'e2e', 'examples',
  'gallery', 'lib', 'node_modules', 'out', 'packages', 'playwright-report', 'public', 'scripts',
  'src', 'static', 'test', 'test-results', 'tests', 'tmp', 'tools', 'vendor',
])
const locks = {
  'package-lock.json': 'npm', 'npm-shrinkwrap.json': 'npm', 'yarn.lock': 'yarn',
  'pnpm-lock.yaml': 'pnpm', 'bun.lock': 'bun', 'bun.lockb': 'bun',
}

function packageTool(dir, pkg) {
  const managers = new Set(Object.keys(locks).filter(file => existsSync(join(dir, file))).map(file => locks[file]))
  const locked = managers.size > 0
  const [declared, version] = (pkg.packageManager || '').split('@')
  if (declared) managers.add(declared)
  if (managers.size > 1) throw new Error('Conflicting package managers. Keep one lockfile matching packageManager.')
  const manager = declared || [...managers][0] || 'npm'
  if (manager === 'npm') {
    return { manager, command: ['npm'], install: [
      ...(locked ? ['ci'] : ['install', '--no-package-lock']), '--prefer-offline', '--no-fund', '--no-audit',
    ] }
  }
  if (manager === 'yarn' || manager === 'pnpm') {
    const modernYarn = manager === 'yarn' && (version ? parseInt(version) > 1 : existsSync(join(dir, '.yarnrc.yml')))
    const frozen = modernYarn ? '--immutable' : '--frozen-lockfile'
    return { manager, command: ['corepack', manager], install: locked ? ['install', frozen] : ['install'] }
  }
  if (manager === 'bun') {
    const bun = version ? 'bun@' + version : 'bun'
    return { manager, command: ['npx', '--yes', bun], install: locked ? ['install', '--frozen-lockfile'] : ['install'] }
  }
  throw new Error('Unsupported package manager: ' + manager)
}

function inspect(dir, slug) {
  const has = file => existsSync(join(dir, file))
  const json = file => has(file) ? JSON.parse(readFileSync(join(dir, file), 'utf8')) : {}
  const marked = has('design.json')
  // A broken app that lost its index should be reported, not silently dropped.
  const appEntry = ['js', 'jsx', 'ts', 'tsx', 'mjs'].some(ext => has('src/main.' + ext))
  if (!marked && !has('index.html') && !has('public/index.html') && !appEntry) return
  const pkg = json('package.json')
  const build = pkg.scripts?.build
  const deps = { ...pkg.dependencies, ...pkg.devDependencies }
  const vite = !!deps.vite || /\bvite build\b/.test(build)
  const cra = !!deps['react-scripts'] || /\breact-scripts build\b/.test(build)
  const viteApp = vite && build && appEntry
  if (!marked && !has('index.html') && !cra && !viteApp && !(build && deps.react && has('public/index.html'))) return
  if (!/^[a-z0-9][a-z0-9._-]*$/i.test(slug)) throw new Error('Use a URL-safe folder name with letters, digits, dots, underscores or hyphens.')
  if (!build && (vite || cra || deps.react)) throw new Error('Missing package.json build script.')
  if (!build && !has('index.html')) throw new Error('Missing index.html or build script.')

  const metadata = json('design.json')
  for (const field of ['name', 'category', 'description', 'thumbnail', 'routing', 'dismissPreviewLabel']) {
    if (metadata[field] !== undefined && typeof metadata[field] !== 'string') throw new Error('Invalid design.json ' + field)
  }
  const tags = metadata.tags ?? []
  if (!Array.isArray(tags) || tags.some(tag => typeof tag !== 'string')) throw new Error('design.json tags must be an array of strings.')
  const routing = metadata.routing ?? (deps.react || cra ? 'history' : 'static')
  if (!['static', 'hash', 'history'].includes(routing)) throw new Error('Unknown design.json routing mode.')
  const url = new URL(slug + '/', publicURL)
  const framework = vite ? (deps.react ? 'React + Vite' : 'Vite') : cra ? 'Create React App' : build ? (deps.react ? 'React' : 'Static build') : 'HTML'
  return {
    slug, dir, base: url.pathname, url: url.href, framework, metadata, tags, routing, vite, cra, build,
    test: pkg.scripts?.test, tool: build ? packageTool(dir, pkg) : null,
  }
}

export function discover(root) {
  const sites = []
  const errors = []
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    const slug = entry.name
    if (!entry.isDirectory() || slug.startsWith('.') || reserved.has(slug.toLowerCase())) continue
    try {
      const site = inspect(join(root, slug), slug)
      if (site) sites.push(site)
    } catch (error) {
      errors.push('[' + slug + '] ' + error.message)
    }
  }
  if (errors.length) throw new Error(errors.sort().join('\n'))
  return sites.sort((a, b) => a.slug.localeCompare(b.slug, 'en', { numeric: true }))
}

export function cardDetails(site, output) {
  const document = parse(readFileSync(join(output, 'index.html'), 'utf8'))
  const head = document.childNodes.find(el => el.tagName === 'html').childNodes.find(el => el.tagName === 'head')
  const title = head.childNodes.find(el => el.tagName === 'title')?.childNodes[0]?.value?.trim()
  const description = head.childNodes.find(el => el.tagName === 'meta' &&
    el.attrs.some(attr => attr.name === 'name' && attr.value === 'description'))?.attrs.find(attr => attr.name === 'content')?.value
  const { slug, url, base, tags, metadata } = site
  const label = slug.replace(/[-_.]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
  return {
    slug, url, base, tags, name: metadata.name?.trim() || title || label,
    category: metadata.category?.trim() || site.framework,
    description: metadata.description?.trim() || description || title || label,
  }
}

function run(site, args, env = {}) {
  const [program, ...prefix] = site.tool.command
  const result = spawnSync(program, [...prefix, ...args], {
    cwd: site.dir, stdio: 'inherit', env: { ...process.env, COREPACK_ENABLE_AUTO_PIN: '0', ...env },
  })
  if (result.error) throw result.error
  if (result.status !== 0) throw new Error([program, ...prefix, ...args].join(' ') + ' failed (' + (result.signal || result.status) + ')')
}

export function install(site) {
  if (site.tool) run(site, site.tool.install)
}

export function testSite(site) {
  if (site.tool && site.test) run(site, ['run', 'test'])
}

export async function buildSite(site, output, { skipInstall = false } = {}) {
  const { dir, base, build, vite, cra, tool } = site
  if (!build) return copySite(dir, output, { plain: true, base })

  // Bundlers may follow public/ symlinks and turn them into ordinary files.
  const assets = join(dir, 'public')
  const publicDir = lstatSync(assets, { throwIfNoEntry: false })
  if (publicDir?.isSymbolicLink() || (publicDir?.isDirectory() &&
      readdirSync(assets, { recursive: true, withFileTypes: true }).some(entry => entry.isSymbolicLink()))) {
    throw new Error('Replace symlinks in public/ with the actual public assets.')
  }
  const modules = join(dir, 'node_modules')
  const cleanAfterBuild = process.env.GITHUB_ACTIONS === 'true' && !existsSync(modules)
  // Give standard Vite and CRA builds a clean target, preserving the project's standalone dist.
  const temp = mkdtempSync(join(dir, '.pages-'))
  try {
    if (!skipInstall) install(site)
    const media = sharedMedia(site, output)
    const args = ['run', 'build']
    const standardVite = vite && /\bvite\s+build\b[^;&|]*$/.test(build)
    if (standardVite) {
      if (tool.manager === 'npm') args.push('--')
      args.push('--base=' + base, '--outDir=' + temp)
    }
    const started = Date.now()
    run(site, args, {
      PUBLIC_URL: base.slice(0, -1), PAGES_BASE: base, ...(cra && { BUILD_PATH: temp }),
      ...(media && { VITE_SHARED_MEDIA: media.base }),
    })
    const source = standardVite || cra ? temp : ['dist', 'build', 'out'].map(name => join(dir, name))
      .find(path => lstatSync(join(path, 'index.html'), { throwIfNoEntry: false })?.mtimeMs >= started)
    if (!source) throw new Error('Build must write a fresh index.html in dist/, build/ or out/.')
    await copySite(source, output, { plain: false, base })
    media?.publish()
  } finally {
    rmSync(temp, { force: true, recursive: true })
    // Bound disk usage on fresh hosted runners as the collection grows.
    if (cleanAfterBuild) rmSync(modules, { force: true, recursive: true })
  }
}
