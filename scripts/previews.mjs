import { copyFileSync, existsSync, lstatSync, mkdirSync } from 'node:fs'
import { extname, join } from 'node:path'
import { chromium } from 'playwright'
import { serve } from './pages.mjs'

function suppliedPreview(site, assets) {
  const { thumbnail } = site.metadata
  if (!thumbnail) return
  if (!/\.(avif|png|webp|jpe?g|gif)$/i.test(thumbnail) ||
      thumbnail.split('/').some(part => !part || part.startsWith('.') || part.includes('\\'))) {
    throw new Error('[' + site.slug + '] thumbnail must be a local raster image path')
  }
  let file = site.dir
  for (const part of thumbnail.split('/')) {
    file = join(file, part)
    if (!existsSync(file) || lstatSync(file).isSymbolicLink()) {
      console.warn('[' + site.slug + '] Thumbnail unavailable. Trying a screenshot.')
      return
    }
  }
  const name = site.slug + extname(file)
  copyFileSync(file, join(assets, name))
  return name
}

export async function launchBrowser() {
  if (process.env.PW_CHANNEL) return chromium.launch({ channel: process.env.PW_CHANNEL })
  return chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch())
}

async function capture(browser, origin, site, path) {
  const page = await browser.newPage({
    // Keep the desktop layout and capture at twice the maximum card width.
    viewport: { width: 1440, height: 900 }, deviceScaleFactor: 0.8,
    reducedMotion: 'reduce', colorScheme: 'light', serviceWorkers: 'block',
  })
  try {
    page.setDefaultTimeout(12000)
    await page.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort())
    const response = await page.goto(origin + site.base)
    if (!response.ok()) throw new Error('Page returned HTTP ' + response.status())
    await page.waitForFunction(() => document.body.getBoundingClientRect().height > 0)
    // Designs can opt in to dismissing a temporary overlay for the preview.
    if (site.metadata.dismissPreviewLabel) {
      const close = page.getByRole('button', { name: site.metadata.dismissPreviewLabel, exact: true })
      await close.click({ timeout: 1500 }).catch(() => {})
    }
    await page.screenshot({ path, type: 'jpeg', quality: 80, animations: 'disabled' })
  } finally {
    await page.close()
  }
}

export async function previews(dist, sites) {
  const assets = join(dist, 'assets', 'previews')
  mkdirSync(assets, { recursive: true })
  const pending = []
  for (const site of sites) {
    const name = suppliedPreview(site, assets)
    if (name) site.card.image = './assets/previews/' + name
    else pending.push(site)
  }
  if (!pending.length) return
  let browser, server
  try {
    const host = await serve(dist)
    server = host.server
    browser = await launchBrowser()
    for (const site of pending) {
      const name = site.slug + '.jpg'
      try {
        await capture(browser, host.origin, site, join(assets, name))
        site.card.image = './assets/previews/' + name
        console.log('[' + site.slug + '] Captured screenshot')
      } catch (error) {
        console.warn('[' + site.slug + '] Using text preview:', error.message.split('\n')[0])
      }
    }
  } catch (error) {
    console.warn('Browser previews unavailable. Using text previews:', error.message.split('\n')[0])
  } finally {
    await browser?.close()
    server?.close()
  }
}
