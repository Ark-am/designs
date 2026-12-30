import { createReadStream, existsSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { join, resolve, sep } from 'node:path'
import mime from 'mime-types'
import { publicURL } from './projects.mjs'

// Pages has one shared 404. Forward only known history-router paths, then
// restore the original URL before the app starts, including search and hash.
export function writeRoutes(dist, sites) {
  const roots = []
  for (const { slug, base, routing } of sites) {
    if (routing !== 'history') continue
    roots.push(base)
    const file = join(dist, slug, 'index.html')
    const html = readFileSync(file, 'utf8')
    const restore = `<script>
      (() => {
        const route = new URLSearchParams(location.search).get('__pages_path')
        if (!route || !route.startsWith('${base}')) return
        const target = new URL(route, location.origin)
        if (target.pathname.startsWith('${base}')) history.replaceState(null, '', target)
      })()
    </script>`
    const insert = (/<base\s/i.test(html) ? '' : `<base href="${base}">`) + restore
    const head = /<head(?:\s[^>]*)?>/i
    writeFileSync(file, head.test(html) ? html.replace(head, '$&' + insert) : html.replace(/^(\s*<!doctype [^>]*>)?/i, '$&' + insert))
  }
  writeFileSync(join(dist, '404.html'), `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found · Ark-am Designs</title>
<script>
  const path = location.pathname
  const root = ${JSON.stringify(roots)}.find(prefix => path.startsWith(prefix) && path !== prefix)
  if (root && !/\\.\\w+$/.test(path)) {
    location.replace(root + '?__pages_path=' + encodeURIComponent(path + location.search + location.hash))
  }
</script>
<h1>Page not found</h1><a href="${publicURL.pathname}">Return to Ark-am Designs</a></html>`)
}

// Serve the same artifact and 404 document as Pages. Never serve the working tree.
export async function serve(dist, port = 0) {
  const base = publicURL.pathname
  const server = createServer((request, response) => {
    function send(file, status) {
      response.writeHead(status, { 'content-type': mime.lookup(file) || 'application/octet-stream', 'cache-control': 'no-store' })
      createReadStream(file).on('error', () => response.destroy()).pipe(response)
    }
    if (!URL.canParse(request.url, 'http://localhost')) return response.writeHead(400).end()
    const url = new URL(request.url, 'http://localhost')
    function redirect(path) {
      response.writeHead(308, { location: path + url.search })
      response.end()
    }
    if (['/', base.slice(0, -1)].includes(url.pathname)) return redirect(base)
    if (url.pathname.startsWith(base)) {
      let path
      try {
        path = decodeURIComponent(url.pathname.slice(base.length))
      } catch {
        response.writeHead(400).end()
        return
      }
      let file = resolve(dist, path)
      if ((file === dist || file.startsWith(dist + sep)) && !path.includes('\0')) {
        if (statSync(file, { throwIfNoEntry: false })?.isDirectory()) {
          if (!url.pathname.endsWith('/')) return redirect(url.pathname + '/')
          file = join(file, 'index.html')
        }
        if (statSync(file, { throwIfNoEntry: false })?.isFile()) return send(file, 200)
      }
    }
    const missing = join(dist, '404.html')
    if (existsSync(missing)) return send(missing, 404)
    response.writeHead(404).end()
  })
  await new Promise((resolve, reject) => server.once('error', reject).listen(port, '127.0.0.1', resolve))
  return { server, origin: 'http://127.0.0.1:' + server.address().port }
}
