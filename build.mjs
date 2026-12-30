import { existsSync, mkdtempSync, renameSync, rmSync, watch } from 'node:fs'
import { join } from 'node:path'
import { buildSite, cardDetails, discover, install, publicURL, testSite } from './scripts/projects.mjs'
import { writeGallery } from './scripts/gallery.mjs'
import { checkAssets } from './scripts/files.mjs'
import { previews } from './scripts/previews.mjs'
import { serve, writeRoutes } from './scripts/pages.mjs'

const root = import.meta.dirname
const dist = join(root, 'dist')
const command = process.argv[2] || 'build'

async function build(sites) {
  const staging = mkdtempSync(join(root, '.pages-'))
  const next = join(staging, 'next')
  const previous = join(staging, 'previous')
  try {
    const failures = []
    for (const site of sites) {
      console.log(`\n[${site.slug}] ${site.framework} · ${site.tool?.manager ?? 'static copy'}`)
      try {
        const destination = join(next, site.slug)
        await buildSite(site, destination, { skipInstall: process.argv.includes('--skip-install') })
        await checkAssets(destination, site.base)
        site.card = cardDetails(site, destination)
        console.log(`[${site.slug}] Built ${site.url}`)
      } catch (error) {
        console.error(`[${site.slug}] ${error.message}`)
        failures.push(site.slug)
      }
    }
    if (failures.length) throw new Error('Build failed for ' + failures.join(', ') + '. No output published.')
    if (!sites.length) throw new Error('No designs discovered. Refusing to replace the gallery.')
    writeRoutes(next, sites)
    await previews(next, sites)
    writeGallery(next, sites)
    if (existsSync(dist)) renameSync(dist, previous)
    try {
      renameSync(next, dist)
    } catch (error) {
      if (existsSync(previous)) renameSync(previous, dist)
      throw error
    }
    console.log(`\nBuilt ${sites.length} designs and gallery in dist/\n`)
  } finally {
    rmSync(staging, { recursive: true, force: true })
  }
}

async function main() {
  let sites
  if (command !== 'preview') {
    sites = discover(root)
    if (command === 'list') {
      for (const site of sites) console.log(`${site.slug} · ${site.framework} · ${site.tool?.manager ?? 'no install'} · ${site.url}`)
      console.log(`${sites.length} designs · Gallery ${publicURL}`)
      return
    }
    if (command === 'setup' || command === 'test') {
      for (const site of sites) (command === 'test' ? testSite : install)(site)
      return
    }
    if (!['build', 'dev'].includes(command)) throw new Error('Expected build, dev, preview, setup, test or list')
    await build(sites)
    if (command === 'build') return
  }
  if (!existsSync(join(dist, 'index.html'))) throw new Error('Run npm run build before preview.')
  const { origin } = await serve(dist, Number(process.env.PORT || (command === 'dev' ? 5173 : 4173)))
  console.log('Ark-am Designs · ' + origin + publicURL.pathname)
  if (command === 'dev') {
    let timer
    watch(join(root, 'gallery'), () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        try {
          writeGallery(dist, sites)
          console.log('Gallery updated. Refresh to see changes.')
        } catch (error) {
          console.error(error.message)
        }
      }, 100)
    })
  }
}

main().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
