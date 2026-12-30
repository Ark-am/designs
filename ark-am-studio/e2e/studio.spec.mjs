import { test, expect } from '@playwright/test'
import { services } from '../src/services.ts'

test.use({ reducedMotion: 'reduce' })
test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('the four service illustrations work without WebGL, including wraparound and keyboard control', async ({
  page,
}) => {
  const next = page.getByRole('button', { name: 'Next service' })
  for (const item of services) {
    const name = page.getByRole('link', { name: 'Explore ' + item.name })
    await expect(name).toBeVisible()
    const art = page.locator('.object img')
    await expect(art).toHaveAttribute('src', './' + item.id + '.webp')
    await art.evaluate((el) => el.decode())
    await next.click()
  }
  await expect(page.locator('.figure-title')).toContainText('Custom software')
  await page.keyboard.press('ArrowLeft')
  await page.getByRole('link', { name: 'Explore UI/UX design' }).click()
  await expect(page.locator('#design')).toBeInViewport()
  expect(
    await page.evaluate(() => [document.querySelectorAll('canvas').length, document.getAnimations().length]),
  ).toEqual([0, 0])
})

test('opening and closing a service, writing and copying a validated inquiry', async ({ page }) => {
  let clipboard
  await page.exposeFunction('recordBrief', (value) => {
    clipboard = value
  })
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: window.recordBrief } }),
  )
  await page.getByRole('link', { name: 'Services', exact: true }).click()
  const trigger = page.getByRole('button', { name: /Cloud & DevOps/ })
  await trigger.click()
  await expect(page.locator('#cloud')).toBeVisible()
  await trigger.click()
  await expect(page.locator('#cloud')).toBeHidden()
  await trigger.click()
  const action = page.getByRole('button', { name: 'Discuss a project' })
  await action.click()
  const modal = page.getByRole('dialog')
  await expect(modal.getByRole('combobox')).toHaveValue('Cloud & DevOps')
  await modal.getByLabel('Your name').fill('   ')
  await modal.getByLabel('Project details').fill('Our team needs a staging environment.')
  await modal.getByRole('button', { name: 'Copy brief' }).click()
  await expect(modal.getByLabel('Your name')).toBeFocused()
  expect(clipboard).toBeUndefined()
  await modal.getByLabel('Your name').fill('A. Tester')
  await modal.getByRole('button', { name: 'Copy brief' }).click()
  await expect(modal.getByRole('status')).toHaveText('Brief copied')
  expect(clipboard).toContain('Cloud & DevOps')
  expect(clipboard).toContain('staging environment')
  expect(clipboard).toContain('A. Tester')
  await page.keyboard.press('Escape')
  await expect(modal).toBeHidden()
  await expect(action).toBeFocused()
})

test('the portfolio stays expanded when coming back from a study', async ({ page }) => {
  await page.getByRole('link', { name: 'View work' }).click()
  await expect(page.locator('.project')).toHaveCount(4)
  await page.getByRole('button', { name: /View all projects/ }).click()
  await expect(page.locator('.project')).toHaveCount(9)
  await page.getByRole('link', { name: /Ark-Compress/ }).click()
  await expect(page).toHaveURL('/#/projects/ark-compress')
  await expect(page.locator('.study h1')).toHaveText('Ark-Compress')
  await page.goBack()
  await expect(page).toHaveURL('/#work')
  await expect(page.locator('.project')).toHaveCount(9)
  await expect(page.locator('#portfolio-heading')).toBeInViewport()
  await page.getByRole('button', { name: 'Show featured' }).click()
  await expect(page.locator('.project')).toHaveCount(4)
})

test('phone menu, FAQ, and copy fallback work on a small screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 655 })
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.getByRole('link', { name: 'Insights' }).click()
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible()
  await expect(page.locator('#writing-heading')).toBeInViewport()
  await page.locator('summary').first().click()
  await expect(page.locator('details p').first()).toBeVisible()
  await page.locator('.top .pill').click()
  const modal = page.locator('.inquiry')
  await modal.getByLabel('Your name').fill('Example')
  await modal.getByLabel('Project details').fill('Test inquiry')
  await modal.getByRole('button', { name: 'Copy brief' }).click()
  await expect(modal.getByLabel('Select and copy your brief')).toHaveValue(/Test inquiry/)
  expect(await modal.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
  await modal.getByRole('button', { name: 'Close contact' }).click()
  await expect(modal).toBeHidden()
  await page.locator('.top .brand').click()
  await expect(page.locator('h1')).toBeInViewport()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})
