import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { serve, writeRoutes } from '../scripts/pages.mjs'
import { discover, publicURL } from '../scripts/projects.mjs'
import { launchBrowser } from '../scripts/previews.mjs'

const root = join(import.meta.dirname, '..')

test('production gallery links, controls and responsive layouts', async t => {
  const sites = discover(root)
  const { origin, server } = await serve(join(root, 'dist'))
  t.after(() => server.close())
  const browser = await launchBrowser()
  t.after(() => browser.close())
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async url => { window.copied = url } } })
  })
  page.setDefaultTimeout(6000)
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('response', r => { if (r.status() >= 400) errors.push(r.url()) })
  const base = origin + publicURL.pathname
  assert.equal((await page.goto(base)).status(), 200)
  assert.equal((await page.reload()).status(), 200)
  assert.equal(await page.locator('.filters span').textContent(), String(sites.length))
  assert.equal(await page.locator('article').count(), sites.length)
  assert.ok(await page.evaluate(async () => {
    await document.fonts.ready
    return [...document.fonts].some(font => font.status === 'loaded')
  }))
  const visible = page.locator('article:visible')
  await page.keyboard.press('/')
  assert.ok(await page.locator('input').evaluate(el => el === document.activeElement))
  await page.keyboard.type('no results should match this 72635')
  assert.equal(await visible.count(), 0)
  await page.locator('.empty button').click()
  assert.equal(await visible.count(), sites.length)
  for (const filter of await page.locator('.filters button').all()) {
    await filter.click()
    const selected = await filter.getAttribute('data-category')
    assert.ok(await visible.count() > 0)
    for (const category of await visible.locator('.category').allTextContents()) {
      if (selected) assert.equal(category, selected)
    }
  }
  await page.locator('.filters button').first().click()
  await page.getByTitle('Dark mode').click()
  await page.reload()
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')
  await page.getByTitle('Light mode').click()
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const view of ['List', 'Grid']) {
      await page.getByTitle(view + ' view').click()
      assert.equal(await page.locator('section').getAttribute('data-view'), view.toLowerCase())
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Overflow at ' + width)
    }
  }
  for (const [i, site] of sites.entries()) {
    const card = page.locator('article').nth(i)
    const img = card.locator('.preview img')
    if (await img.count()) await img.evaluate(el => { el.loading = 'eager'; return el.decode() })
    assert.equal(await card.locator('.preview').getAttribute('href'), site.base)
    assert.equal(await card.locator('.demo').getAttribute('href'), site.base)
    await card.locator('.copy').click()
    assert.equal(await page.evaluate(() => window.copied), site.url)
    const [demo] = await Promise.all([page.waitForEvent('popup'), card.locator('.demo').click()])
    await demo.waitForLoadState()
    assert.equal(demo.url(), origin + site.base)
    assert.ok((await demo.reload()).ok())
    await demo.close()
  }
  assert.deepEqual(errors, [])
  assert.equal((await fetch(origin + '/package.json')).status, 404)
  assert.equal((await fetch(base + '../.git/config')).status, 404)
  assert.equal((await fetch(base + 'missing/')).status, 404)
})

test('history routes restore query and hash before startup on direct load and refresh', async t => {
  const output = mkdtempSync(join(tmpdir(), 'pages-route-'))
  t.after(() => rmSync(output, { recursive: true, force: true }))
  const base = publicURL.pathname + 'router/'
  mkdirSync(join(output, 'router'))
  writeFileSync(join(output, 'router/index.html'), '<!doctype html><head></head><body><script>document.title = location.href</script>')
  writeRoutes(output, [{ slug: 'router', routing: 'history', base }])
  const { origin, server } = await serve(output)
  t.after(() => server.close())
  const browser = await launchBrowser()
  t.after(() => browser.close())
  const page = await browser.newPage()
  const target = origin + base + 'product/42?query=a%26b&more=c+d#reviews'
  for (const load of [() => page.goto(target), () => page.reload()]) {
    await load()
    await page.waitForFunction(href => document.title === href, target, { timeout: 5000 })
    assert.equal(page.url(), target)
    assert.equal(await page.evaluate(() => document.baseURI), origin + base)
  }
})
