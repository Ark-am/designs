import { test, expect } from '@playwright/test'

const button = (scope, name) => scope.getByRole('button', { name, exact: true })

test.use({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  launchOptions: { args: ['--disable-webgl'] },
})

test('mobile without WebGL loads the selected image and keeps navigation usable', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('radio', { name: 'UI/UX design' }).tap()
  const fallback = page.locator('.device img')
  await expect(fallback).toHaveAttribute('src', /design\.webp$/)
  await expect(fallback).toBeVisible()
  await expect.poll(() => fallback.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0)
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport({ ratio: 1 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await button(page, 'Switch service').tap()
  await button(page, 'All services').tap()
  await page.getByRole('button', { name: /cloud & devops.*explore service/i }).tap()
  await expect(page.getByText('AWS', { exact: true })).toBeInViewport()
})

test('landscape keeps the service selector clear of the header', async ({ page }) => {
  await page.setViewportSize({ width: 667, height: 375 })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const logo = await button(page, 'Ark-am home').boundingBox()
  const track = await page.getByRole('radiogroup').boundingBox()
  expect(track.y).toBeGreaterThan(logo.y + logo.height)
  await page.getByRole('radio', { name: 'Cloud & DevOps' }).tap()
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/cloud/i)
  await expect(button(page.locator('.actions'), 'Free consultation')).toBeInViewport({ ratio: 1 })
})
