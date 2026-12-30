import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { checkAssets, copySite } from '../scripts/files.mjs'

const base = '/designs/example/'

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'designs-files-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const site = join(root, 'site')
  const output = join(root, 'output')
  async function add(name, contents = 'content') {
    const path = join(site, name)
    await mkdir(dirname(path), { recursive: true })
    await writeFile(path, contents)
  }
  return { site, output, add, copy: (plain = true) => copySite(site, output, { plain, base }) }
}

test('plain HTML, nested pages and CSS resolve root links inside the design', async t => {
  const { add, copy, output } = await fixture(t)
  const html = `<a href="/about/?a=1&amp;b=2">About</a>
    <picture><source srcset="/sm.webp 1x, /lg.webp 2x"><img src=/sm.webp></picture>
    <img srcset="data:image/jpeg;base64,/9j/4AAQ 1x,/lg.webp 2x">
    <template><svg><use xlink:href="/icons.svg#check"></use></svg></template>
    <style>body { background: url('/hero.jpg') }</style>
    <div style="background:url(/logo.png)"></div>
    <script src="./local.js"></script><script>const s = '<img src="/keep.jpg">'</script>
    <a href="#faq"></a><img src="//cdn.test/photo.jpg"><a href="https://example.com/"></a>
    <a href="/designs/example/"></a>`
  await add('index.html', html)
  await add('about/index.html', html)
  await add('css/site.css', '@import "/fonts.css";a{background:url( /a.png ),url(//cdn.test/b.png),url(../c.png)}')
  await copy()
  const expected = html.replace(/\/(?=about|sm|lg|icons\.|hero\.|logo\.)/g, base)
  for (const path of ['index.html', 'about/index.html']) {
    assert.equal(await readFile(join(output, path), 'utf8'), expected)
  }
  assert.equal(await readFile(join(output, 'css/site.css'), 'utf8'),
    `@import "${base}fonts.css";a{background:url( ${base}a.png ),url(//cdn.test/b.png),url(../c.png)}`)
})

for (const plain of [true, false]) {
  test(`${plain ? 'plain' : 'built'} designs include only runtime files`, async t => {
    const { add, site, copy, output } = await fixture(t)
    const allowed = [
      'index.html', 'scripts/app.mjs', 'app.js', 'style.css', 'tokens.css', 'logo.svg', 'inter-tight-license.txt',
      'data/products.json', 'assets/font.woff2', 'cover.webp', 'favicon.ico', 'robots.txt', 'manifest.json',
    ]
    const excluded = [
      'node_modules/app/index.js', 'dist/index.html', 'build/index.html', 'src/App.js', 'test-results/index.html',
      'tests/index.html', 'e2e/home.spec.js', 'app.test.js', 'scripts/build.mjs', 'server.js', 'vite.config.js',
      'package.json', 'package-lock.json', 'tsconfig.json', 'design.json', 'logo.psd', 'main.tsx', 'style.css.map',
      '.git/HEAD', '.hidden/index.html', '.env', 'data/credentials.json', 'assets/secret.json', 'private/key.js',
      'assets/serviceAccountKey.json', 'data/client_secret_123.json', 'assets/tokens.json',
      'README.md', 'api-key.txt', 'app.pem', 'dev.log',
    ]
    for (const path of [...allowed, ...excluded]) await add(path)
    await symlink(join(site, '.env'), join(site, 'link.js'))
    await symlink(join(site, 'private'), join(site, 'linked'))
    await copy(plain)
    const entries = await readdir(output, { recursive: true, withFileTypes: true })
    const paths = entries.filter(entry => !entry.isDirectory())
      .map(entry => join(entry.parentPath, entry.name).slice(output.length + 1))
    assert.deepEqual(paths.sort(), allowed.sort())
  })
}

test('framework output stays byte-for-byte intact', async t => {
  const { add, copy, output } = await fixture(t)
  const html = '<link href="/already-built.css"><script src="./assets/app.js"></script>'
  const css = 'body { background: url(/already-built.webp) }'
  await add('index.html', html)
  await add('already-built.css', css)
  await copy(false)
  assert.equal(await readFile(join(output, 'index.html'), 'utf8'), html)
  assert.equal(await readFile(join(output, 'already-built.css'), 'utf8'), css)
})

test('missing, linked and empty entry points fail the build', async t => {
  const { site, add, copy } = await fixture(t)
  await add('other.html')
  await assert.rejects(copy(), /index\.html/)
  await add('index.html', '  \n')
  await assert.rejects(copy(), /index\.html/)
  await rm(join(site, 'index.html'))
  await symlink(join(site, 'other.html'), join(site, 'index.html'))
  await assert.rejects(copy(), /index\.html/)
})

test('published scripts, styles, fonts and images must resolve within the design', async t => {
  const { add, site } = await fixture(t)
  await add('index.html', '<link rel="stylesheet" href="css/style.css?v=2"><img src="https://example.org/a.jpg">')
  await add('css/style.css', 'span {background: url(../photo.png#view)}')
  await assert.rejects(checkAssets(site, base), /missing asset .*photo.png/)
  await add('photo.png')
  await checkAssets(site, base)
  await add('index.html', '<script type="module" src="/src/main.tsx"></script>')
  await assert.rejects(checkAssets(site, base), /missing asset .*main.tsx/)
  await add('index.html', '<script src="/assets/main.js"></script>')
  await add('assets/main.js')
  await assert.rejects(checkAssets(site, base), /missing asset .*main.js/)
  await add('index.html', '<script src="' + base + 'assets/main.js"></script>')
  await checkAssets(site, base)
})
