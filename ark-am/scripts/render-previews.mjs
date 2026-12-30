import { writeFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'
import { createServer } from 'vite'

// Keep the service gallery and non-WebGL preview in sync with the live model.
const server = await createServer({ server: { host: '127.0.0.1', port: 0, open: false } })
let browser
try {
  await server.listen()
  browser = await chromium.launch({
    channel: process.env.PW_CHANNEL ?? 'chrome',
    args: ['--enable-unsafe-swiftshader'],
  })
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  await page.goto(server.resolvedUrls.local[0])
  await page.waitForSelector('.device img')
  const previews = await page.evaluate(async () => {
    const { createCartridge } = await import('/src/cartridge.ts')
    const { services } = await import('/src/services.ts')
    await document.fonts.load('900 80px "Inter Tight Variable"')
    const canvas = document.createElement('canvas')
    const renderer = createCartridge(canvas)
    try {
      return services.map(({ id }, index) => {
        renderer.draw(index, -0.15, -0.45, -0.215, 0, 1160)
        return { id, image: canvas.toDataURL('image/webp', 0.94).split(',')[1] }
      })
    } finally {
      renderer.dispose()
    }
  })
  for (const { id, image } of previews) {
    await writeFile('public/' + id + '.webp', Buffer.from(image, 'base64'))
  }
} finally {
  await browser?.close()
  await server.close()
}
