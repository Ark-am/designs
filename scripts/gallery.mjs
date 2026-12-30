import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const gallery = join(import.meta.dirname, '..', 'gallery')
const font = join(import.meta.dirname, '..', 'node_modules', '@fontsource-variable', 'inter')
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

// Interpolate the contours of a folded ribbon.
function wave() {
  return Array.from({ length: 38 }, (_, i) => {
    const t = i / 37
    const x = Math.round(168 + 178 * t)
    return `<path d="M0 ${78 + i} C105 ${175 - i * 4} ${x - 65} 22 ${x} ${74 - i}
      S${x + 85} ${206 - i * 2} ${x + 150} ${145 - i * 2}
      S500 ${24 + i * 4} 560 ${60 + i}"/>`
  }).join('')
}

function card({ name, category, description, tags, slug, url, base, image }, index) {
  const label = escape(name)
  const keywords = escape([name, category, description, slug, ...tags].join(' '))
  return `<article data-terms="${keywords}" data-category="${escape(category)}">
    <a class="preview" href="${base}" target="_blank" rel="noopener" aria-label="Preview ${label} in a new tab">
      <span class="fallback" aria-hidden="true">${label}</span>
      ${image ? `<img src="${image}" width="1152" height="720" alt="${label} homepage" ${index >= 2 ? 'loading="lazy"' : ''}>` : ''}
    </a>
    <div class="details">
      <div class="summary">
        <h2>${label}</h2>
        <span class="category">${escape(category)}</span>
        <p>${escape(description)}</p>
      </div>
      <div class="actions">
        <button class="copy" type="button" data-url="${url}" aria-label="Copy Public URL for ${label}" title="Copy Public URL">
          <svg aria-hidden="true"><use href="#link"/></svg>
        </button>
        <a class="demo" href="${base}" target="_blank" rel="noopener" aria-label="Open Live Demo for ${label} in a new tab">
          Open Live Demo <svg aria-hidden="true"><use href="#diagonal"/></svg>
        </a>
      </div>
    </div>
  </article>`
}

export function writeGallery(dist, sites) {
  const assets = join(dist, 'assets')
  mkdirSync(assets, { recursive: true })
  for (const file of ['gallery.css', 'gallery.js', 'mark.svg']) copyFileSync(join(gallery, file), join(assets, file))
  copyFileSync(join(font, 'files/inter-latin-wght-normal.woff2'), join(assets, 'inter.woff2'))
  copyFileSync(join(font, 'LICENSE'), join(assets, 'inter-license.txt'))
  const template = readFileSync(join(gallery, 'index.html'), 'utf8')
  const cards = sites.map(site => site.card)
  const categories = [...new Set(cards.map(item => item.category))].sort()
  const filters = categories.map(cat => `<button type="button" aria-pressed="false" data-category="${escape(cat)}">${escape(cat)}</button>`).join('')
  const html = template.replace('<!--count-->', String(cards.length)).replace('<!--year-->', String(new Date().getFullYear()))
    .replace('<!--wave-->', wave()).replace('<!--filters-->', () => filters).replace('<!--cards-->', () => cards.map(card).join('\n'))
  writeFileSync(join(dist, 'index.html'), html)
}
