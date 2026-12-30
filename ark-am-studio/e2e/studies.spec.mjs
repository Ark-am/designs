import { test, expect } from '@playwright/test'
import { projects } from '../src/projects.ts'
import { galleries } from '../src/galleries.ts'

async function expectStudy(page, project) {
  await expect(page).toHaveURL('/' + project.url)
  await expect(page.locator('.study h1')).toHaveText(project.name)
  await expect(page.getByRole('link', { name: 'Back to portfolio' })).toHaveAttribute('href', '#work')
  expect(page.context().pages()).toHaveLength(1)
}

async function expectFit(page) {
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    page.viewportSize().width,
  )
}

for (const [index, project] of projects.entries()) {
  test(project.name + ' deep link loads its cover, gallery and neighbor links', async ({ page }) => {
    await page.goto('/#/projects/' + project.slug)
    await expectStudy(page, project)
    const photos = page.locator('.study-lead img, .study-sheets img')
    const paths = [project.image, ...galleries[project.slug].map((item) => item.image)]
    await expect(photos).toHaveCount(paths.length)

    // Scroll through the original lazy images and require actual decoded pixels.
    for (const [i, path] of paths.entries()) {
      const photo = photos.nth(i)
      await photo.scrollIntoViewIfNeeded()
      await expect(photo).toHaveAttribute('src', './' + path)
      await photo.evaluate((img) => img.decode())
      await expect(photo).toBeVisible()
    }
    await expect(page.getByRole('link', { name: 'Previous case study' })).toHaveAttribute(
      'href',
      projects.at(index - 1).url,
    )
    await expect(page.getByRole('link', { name: 'Next case study' })).toHaveAttribute(
      'href',
      projects[(index + 1) % projects.length].url,
    )
    await expectFit(page)
    await page.setViewportSize({ width: 360, height: 800 })
    await expectFit(page)
  })
}

test('neighbor navigation wraps in both directions and returns to the top', async ({ page }) => {
  await page.goto('/' + projects[0].url)
  await page.getByRole('link', { name: 'Previous case study' }).click()
  await expectStudy(page, projects.at(-1))
  await expect(page.locator('.study h1')).toBeInViewport()
  await page.getByRole('link', { name: 'Next case study' }).click()
  await expectStudy(page, projects[0])
  await page.getByRole('link', { name: 'Next case study' }).click()
  await expectStudy(page, projects[1])
  await page.goBack()
  await expectStudy(page, projects[0])
})

test('keyboard opens, zooms, browses and returns focus to the selected screenshot', async ({ page }) => {
  await page.goto('/#/projects/ark-fom')
  await page.getByRole('button', { name: 'Screenshots', exact: true }).click()
  const gallery = page.locator('.study-gallery')
  await expect(gallery).toBeFocused()
  const shots = gallery.locator('.study-sheets button')
  await expect(shots).toHaveCount(14)
  await expect(shots.first()).toBeInViewport()
  await page.keyboard.press('Tab')
  await expect(shots.first()).toBeFocused()
  await page.keyboard.press('Enter')

  const dialog = page.getByRole('dialog', { name: 'Ark-FoM screenshots' })
  const image = dialog.getByRole('img')
  const viewer = dialog.getByRole('region', { name: 'Screenshot viewer' })
  await expect(image).toHaveAttribute('alt', 'Dashboard')
  await page.keyboard.press('ArrowRight')
  await expect(image).toHaveAttribute('alt', 'Machining chapter notes')
  await image.evaluate((img) => img.decode())
  await page.keyboard.press('=')
  await expect(dialog.getByRole('button', { name: 'Zoom out' })).toBeVisible()
  expect(
    await viewer.evaluate((el) => el.scrollWidth > el.clientWidth && el.scrollHeight > el.clientHeight),
  ).toBe(true)
  await page.keyboard.press('-')
  await expect(image).toBeInViewport({ ratio: 0.99 })
  await page.keyboard.press('ArrowLeft')
  await expect(image).toHaveAttribute('alt', 'Dashboard')
  await dialog.getByRole('button', { name: 'Previous screenshot' }).click()
  await expect(image).toHaveAttribute('alt', 'Flagged exam question')
  await dialog.getByRole('button', { name: 'Next screenshot' }).click()
  await expect(image).toHaveAttribute('alt', 'Dashboard')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(shots.first()).toBeFocused()
})

test.describe('touch gallery', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

  test('swipe from a web screenshot to Android, zoom and close', async ({ page, context }) => {
    await page.goto('/#/projects/ark-fom')
    await expectStudy(page, projects[0])
    await expectFit(page)
    await page.getByRole('button', { name: 'Mock exam options' }).tap()
    const dialog = page.getByRole('dialog')
    const image = dialog.getByRole('img')
    await expect(image).toHaveAttribute('alt', 'Mock exam options')
    await expect(image).toBeInViewport({ ratio: 0.99 })

    // Chromium dispatches a native touch sequence, so the browser's gesture
    // handling and the viewer's swipe handler both participate.
    const client = await context.newCDPSession(page)
    const touch = (type, x) =>
      client.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: x === undefined ? [] : [{ x, y: 420 }],
      })
    await touch('touchStart', 300)
    for (const x of [260, 210, 160, 110, 70]) await touch('touchMove', x)
    await touch('touchEnd')
    await client.detach()
    await expect(image).toHaveAttribute('alt', 'Daily progress')
    await image.evaluate((img) => img.decode())
    await expect(image).toBeInViewport({ ratio: 0.99 })
    await image.tap()
    await dialog.getByRole('button', { name: 'Zoom out' }).tap()
    await expect(image).toBeInViewport({ ratio: 0.99 })
    await dialog.getByRole('button', { name: 'Close screenshot' }).tap()
    await expect(dialog).toBeHidden()
    await expectFit(page)
  })
})
