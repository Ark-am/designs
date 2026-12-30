import { test, expect } from '@playwright/test'
import { projects } from '../src/projects.ts'

const fragment = ({ slug }) => `#/projects/${slug}`

test.beforeEach(async ({ context, baseURL }) => {
  const origin = new URL(baseURL).origin
  await context.route('**/*', (route) =>
    new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
  )
})

async function expectStudy(page, project) {
  await expect(page).toHaveURL('/' + fragment(project))
  await expect(page.locator('.study h1')).toHaveText(project.name)
  expect(page.context().pages()).toHaveLength(1)
}

test('portfolio opens a local case study and Back restores the work section', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'View work' }).click()
  await page.locator('#portfolio-grid button').first().click()
  await page.getByRole('dialog').getByRole('link', { name: 'Full case study' }).click()
  await expectStudy(page, projects[0])

  const gallery = page.locator('.study-gallery button')
  await expect(gallery).toHaveCount(14)
  await gallery.first().click()
  const lightbox = page.locator('dialog.study-lightbox')
  const image = lightbox.locator('img')
  await expect(image).toBeVisible()
  await expect(image).toHaveAttribute('alt', /\S/)
  const first = await image.getAttribute('alt')
  await page.keyboard.press('ArrowRight')
  await expect(image).not.toHaveAttribute('alt', first)
  await expect.poll(() => image.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0)
  await page.keyboard.press('ArrowLeft')
  await expect(image).toHaveAttribute('alt', first)
  await page.keyboard.press('Escape')
  await expect(lightbox).toBeHidden()

  await page.goBack()
  await expect(page.locator('.study')).toHaveCount(0)
  await expect(page.locator('#portfolio-grid')).toBeInViewport()
  await expect(page.getByRole('dialog')).toBeHidden()
})

for (const [i, project] of projects.entries()) {
  test(`${project.name} deep link and neighboring studies stay in this tab`, async ({ page }) => {
    await page.goto('/' + fragment(project))
    await expectStudy(page, project)
    const previous = page.locator('a[aria-label="Previous case study"]')
    const next = page.locator('a[aria-label="Next case study"]')
    const before = projects.at(i - 1)
    const after = projects[(i + 1) % projects.length]
    await expect(previous).toHaveAttribute('href', fragment(before))
    await expect(next).toHaveAttribute('href', fragment(after))
    await previous.click()
    await expectStudy(page, before)
    await next.click()
    await expectStudy(page, project)
    await next.click()
    await expectStudy(page, after)
  })
}

test.describe('mobile case studies', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

  test('screenshots fit the viewport and the portfolio link works on touch', async ({ page }) => {
    await page.goto('/#/projects/ark-fom')
    await expectStudy(page, projects[0])
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.locator('.study-gallery button').first().tap()
    await expect(page.locator('dialog.study-lightbox img')).toBeInViewport({ ratio: 0.99 })
    await page.keyboard.press('Escape')
    await page.getByRole('link', { name: 'Back to portfolio' }).first().tap()
    await expect(page.locator('#portfolio-grid')).toBeInViewport()
    await expect(page.locator('.study')).toHaveCount(0)
  })
})
