import { test, expect } from '@playwright/test'

test.use({ reducedMotion: 'no-preference' })

const notice = (page) => page.getByRole('status').filter({ hasText: 'Animations paused' })

async function open(page, { cpu = 8, memory = 8, webgl = true } = {}) {
  await page.addInitScript(
    ({ cpu, memory, webgl }) => {
      Object.defineProperties(navigator, {
        hardwareConcurrency: { value: cpu },
        deviceMemory: { value: memory },
      })

      const probe = (window.motionProbe = { contexts: 0, frames: 0, slow: false })
      const getContext = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (type, ...options) {
        if (type.startsWith('webgl')) {
          probe.contexts++
          if (!webgl) return null
        }
        return getContext.call(this, type, ...options)
      }

      const frame = window.requestAnimationFrame.bind(window)
      let lastTime = 0
      let simulatedTime = 0
      window.requestAnimationFrame = (callback) =>
        frame((time) => {
          probe.frames++
          if (time !== lastTime) {
            simulatedTime = probe.slow ? simulatedTime + 85 : time
            lastTime = time
          }
          callback(simulatedTime)
        })
      // Observe the page's own callbacks without counting our sampling frames.
      probe.idleFrames = async () => {
        const start = probe.frames
        for (let i = 0; i < 6; i++) await new Promise(frame)
        return probe.frames - start
      }
    },
    { cpu, memory, webgl },
  )
  await page.goto('/')
}

async function expectLite(page) {
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'lite')
  await expect(page.locator('.device canvas')).toHaveCount(0)
  await expect(page.locator('.device img')).toBeVisible()
  await expect.poll(() => page.evaluate(() => window.motionProbe.idleFrames())).toBe(0)
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
}

async function expectStaticTour(page) {
  await expectLite(page)
  await page.getByRole('radio', { name: 'Cloud & DevOps' }).click()
  await expect(page.locator('.device img')).toHaveAttribute('src', /cloud\.webp$/)
  await page.getByRole('button', { name: 'Explore the service' }).click()
  await expect(page.getByText('AWS', { exact: true })).toBeVisible()
  await expectLite(page)
  expect(await page.evaluate(() => window.motionProbe.contexts)).toBe(0)
  const urls = await page.evaluate(() => performance.getEntriesByType('resource').map((entry) => entry.name))
  expect(urls.some((url) => new URL(url).pathname.endsWith('/cartridge.ts'))).toBe(false)
}

test('two CPU cores skip WebGL and dismissing the notice survives a reload', async ({ page }) => {
  await open(page, { cpu: 2 })
  await expect(notice(page)).toBeVisible()
  await page.getByRole('button', { name: 'Dismiss animation notice' }).click()
  await expect(notice(page)).toBeHidden()
  await page.reload()
  await expectStaticTour(page)
  await expect(notice(page)).toBeHidden()
})

test('limited memory starts in lite mode and users can opt into animation', async ({ page }) => {
  await open(page, { memory: 2 })
  await expect(notice(page)).toBeVisible()
  await expectStaticTour(page)
  await page.getByRole('button', { name: 'Try animations' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'full')
  await expect(page.locator('.device canvas.ready')).toBeVisible()
  await expect(notice(page)).toBeHidden()
})

test('reduced motion skips the renderer while keeping the tour usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page)
  await expectStaticTour(page)
})

test('enabling reduced motion stops a running renderer', async ({ page }) => {
  await open(page)
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'full')
  await expect(page.locator('.device canvas.ready')).toBeVisible()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expectLite(page)
})

test('unavailable WebGL shows an explanation and stops rendering', async ({ page }) => {
  await open(page, { webgl: false })
  await expect(notice(page)).toBeVisible()
  await expectLite(page)
})

test('sustained slow frames pause an active WebGL presentation', async ({ page }) => {
  await open(page)
  await expect(page.locator('.device canvas.ready')).toBeVisible()
  await page.evaluate(() => {
    window.motionProbe.slow = true
  })
  await expect(notice(page)).toContainText('slowing down', { timeout: 12000 })
  await expectLite(page)
  await page.reload()
  await expectStaticTour(page)
})

test('manual pause and resume preserve the selected service', async ({ page }) => {
  await open(page)
  await expect(page.locator('.device canvas.ready')).toBeVisible()
  const menu = page.getByRole('button', { name: 'Switch service' })
  const cloud = page.getByRole('radio', { name: 'Cloud & DevOps' })
  await cloud.click()
  await menu.click()
  await page.getByRole('button', { name: 'Pause animations' }).click()
  await expectLite(page)
  await expect(notice(page)).toBeVisible()
  await expect(cloud).toBeChecked()
  await menu.click()
  await page.getByRole('button', { name: 'Resume animations' }).click()
  await expect(page.locator('.device canvas.ready')).toBeVisible()
  await expect(cloud).toBeChecked()
  await expect(notice(page)).toBeHidden()
})

test('the renderer sleeps behind the contact drawer and below the tour', async ({ page }) => {
  await open(page)
  await expect(page.locator('.device canvas.ready')).toBeVisible()
  const activity = () => expect.poll(() => page.evaluate(() => window.motionProbe.idleFrames()))
  await activity().toBeGreaterThan(0)
  await page.getByRole('button', { name: 'Contact Ark-am' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await activity().toBe(0)
  await page.keyboard.press('Escape')
  await activity().toBeGreaterThan(0)
  await page.locator('#work').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
  await activity().toBe(0)
  await page.evaluate(() => window.scrollTo(0, 0))
  await activity().toBeGreaterThan(0)
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'full')
})

test('losing the WebGL context switches to a static image and explains why', async ({ page }) => {
  await open(page)
  await page.locator('.device canvas.ready').evaluate((canvas) => {
    canvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()
  })
  await expectLite(page)
  await expect(notice(page)).toContainText('browser')
})

test('a single stall does not trigger the fallback', async ({ page }) => {
  await open(page)
  const paused = await page.evaluate(async () => {
    const { frameHealth } = await import('/src/frameHealth.ts')
    const health = frameHealth()
    let now = 1
    for (let i = 0; i < 220; i++) {
      now += i === 85 ? 1500 : 17
      if (health.struggling(now)) return true
    }
    return false
  })
  expect(paused).toBe(false)
})
