import { createHash } from 'node:crypto'
import { existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync } from 'node:fs'
import { join } from 'node:path'

// Only explicitly opted-in public media participates. A different filename or
// even a single changed byte gives that design a separate directory.
function fingerprint(root, entries) {
  const hash = createHash('sha256')
  function visit(path) {
    const file = join(root, path)
    const info = lstatSync(file)
    if (info.isDirectory()) {
      for (const name of readdirSync(file).sort()) visit(path + '/' + name)
    } else {
      if (!info.isFile() || !/\.(webp|avif|png|jpe?g|gif)$/i.test(path)) {
        throw new Error('Expected a public image in sharedMedia: ' + path)
      }
      hash.update(JSON.stringify([path, info.size]))
      hash.update(readFileSync(file))
    }
  }
  for (const entry of entries) visit(entry)
  return hash.digest('hex').slice(0, 24)
}

export function sharedMedia(site, output) {
  const entries = site.metadata.sharedMedia
  if (entries === undefined) return
  if (!site.vite || !Array.isArray(entries) || !entries.length || new Set(entries).size !== entries.length ||
      entries.some(name => typeof name !== 'string' || !/^[a-z0-9][a-z0-9._-]*$/i.test(name))) {
    throw new Error('sharedMedia must list unique top-level public image files or folders in a Vite app.')
  }
  const names = [...entries].sort()
  const id = fingerprint(join(site.dir, 'public'), names)
  const base = '../assets/media/' + id + '/'
  const shared = join(output, base)
  return {
    base,
    publish() {
      // Only relocate files that have passed the normal deployment filter.
      if (fingerprint(output, names) !== id) throw new Error('Built sharedMedia differs from public files')
      const duplicate = existsSync(shared)
      mkdirSync(shared, { recursive: true })
      for (const name of names) {
        const staged = join(output, name)
        if (duplicate) rmSync(staged, { recursive: true })
        else renameSync(staged, join(shared, name))
      }
      console.log('[' + site.slug + '] ' + (duplicate ? 'Reused' : 'Published') + ' media ' + id)
    },
  }
}
