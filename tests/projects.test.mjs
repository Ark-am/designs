import { strict as assert } from 'node:assert'
import { spawnSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { cardDetails, discover } from '../scripts/projects.mjs'
import { writeGallery } from '../scripts/gallery.mjs'
import { sharedMedia } from '../scripts/media.mjs'

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'pages-test-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  function add(path, content = '') {
    const file = join(root, path)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, typeof content === 'string' ? content : JSON.stringify(content))
  }
  return { root, add }
}

test('only root websites are listed, with isolated package managers and public paths', t => {
  const { root, add } = fixture(t)
  for (const folder of ['.hidden', '.github', 'node_modules', 'dist', 'tests', 'tools', 'nested/site', 'gallery']) {
    add(folder + '/index.html', '<title>Ignored</title>')
  }
  add('unrelated/package.json', { scripts: { build: 'tsc' } })
  add('unrelated-lib/package.json', { scripts: { build: 'vite build' } })
  add('unrelated-lib/src/index.ts')
  add('unrelated-lib/vite.config.ts')
  add('plain/index.html', '<title>Salt &amp; Pepper</title>')
  add('plain/package.json', { scripts: { lint: 'eslint' } })
  add('legacy/public/index.html')
  add('legacy/package.json', { scripts: { build: 'react-scripts build' } })
  add('legacy/yarn.lock')
  add('vite-app/index.html')
  add('vite-app/package.json', { scripts: { build: 'tsc && vite build' }, dependencies: { react: '19' } })
  add('vite-app/pnpm-lock.yaml')
  symlinkSync(join(root, 'plain'), join(root, 'linked'))
  const sites = discover(root)
  assert.deepEqual(sites.map(site => [site.slug, site.framework, site.tool?.manager]), [
    ['legacy', 'Create React App', 'yarn'], ['plain', 'HTML', undefined], ['vite-app', 'React + Vite', 'pnpm'],
  ])
  assert.equal(sites[1].url, 'https://ark-am.github.io/designs/plain/')
  assert.equal(cardDetails(sites[1], sites[1].dir).name, 'Salt & Pepper')
  assert.equal(sites[2].routing, 'history')
})

test('metadata, titles, and fallback labels are rendered as text', t => {
  const { root, add } = fixture(t)
  add('a-site/index.html', '<p>Home</p>')
  add('b-site/index.html', '<title>Title</title>')
  add('b-site/design.json', { name: '<script>alert(1)</script>', category: 'Food & Drink', tags: ['"color"'] })
  const sites = discover(root)
  for (const site of sites) site.card = cardDetails(site, site.dir)
  assert.equal(sites[0].card.name, 'A Site')
  writeGallery(join(root, 'dist'), sites)
  const html = readFileSync(join(root, 'dist/index.html'), 'utf8')
  assert.match(html, /Food &amp; Drink/)
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/)
  assert.match(html, /&quot;color&quot;/)
  assert.doesNotMatch(html, /<script>alert/)
})

test('conflicting locks, incomplete designs and missing build scripts fail visibly', t => {
  const { root, add } = fixture(t)
  add('bad/index.html', 'page')
  add('bad/package.json', { scripts: { build: 'vite build' } })
  add('bad/yarn.lock')
  add('bad/package-lock.json')
  add('broken/design.json', {})
  add('missing/index.html', 'page')
  add('missing/package.json', { dependencies: { react: '19' } })
  assert.throws(() => discover(root), /\[bad\] Conflicting.*\n\[broken\] Missing.*\n\[missing\] Missing/)
})

test('one failed project prevents replacing the previous complete dist', t => {
  const { root, add } = fixture(t)
  add('dist/index.html', 'last successful build')
  add('working/index.html', '<title>Working</title>')
  add('empty/index.html', '')
  const repo = join(import.meta.dirname, '..')
  copyFileSync(join(repo, 'build.mjs'), join(root, 'build.mjs'))
  symlinkSync(join(repo, 'scripts'), join(root, 'scripts'))
  const result = spawnSync(process.execPath, ['build.mjs'], { cwd: root, encoding: 'utf8' })
  assert.equal(result.status, 1)
  assert.match(result.stderr, /Build failed for empty/)
  assert.match(result.stdout, /\[working\] Built/)
  assert.equal(readFileSync(join(root, 'dist/index.html'), 'utf8'), 'last successful build')
  assert.equal(readdirSync(root).some(name => name.startsWith('.pages-')), false)
})

test('only identical opt-in image collections share a deployed path', t => {
  const { root, add } = fixture(t)
  function stage(slug, content) {
    const dir = join(root, slug)
    const output = join(root, 'dist', slug)
    const site = { slug, dir, vite: true, metadata: { sharedMedia: ['images', 'photo.webp'] } }
    for (const folder of [slug + '/public', 'dist/' + slug]) {
      add(folder + '/images/deep/cover.webp', content)
      add(folder + '/photo.webp', 'photo')
      add(folder + '/unique.webp', slug)
    }
    const media = sharedMedia(site, output)
    media.publish()
    assert.deepEqual(readdirSync(output), ['unique.webp'])
    assert.equal(readFileSync(join(output, media.base, 'images/deep/cover.webp'), 'utf8'), content)
    assert.equal(readFileSync(join(dir, 'public/images/deep/cover.webp'), 'utf8'), content)
    return media.base
  }
  const first = stage('one', 'original')
  assert.equal(first, stage('two', 'original'))
  assert.notEqual(first, stage('three', 'changed'))
  assert.equal(readdirSync(join(root, 'dist/assets/media')).length, 2)
  for (const name of ['../unsafe', '.hidden', '']) {
    assert.throws(() => sharedMedia({ vite: true, metadata: { sharedMedia: [name] } }, root), /sharedMedia/)
  }
})
