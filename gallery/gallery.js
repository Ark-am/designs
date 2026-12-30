const buttons = selector => [...document.querySelectorAll(selector + ' button')]
const search = document.querySelector('input')
const collection = document.querySelector('.collection')
const designs = [...collection.querySelectorAll('article')]
const empty = document.querySelector('.empty')
const toast = document.querySelector('#toast')
let currentCategory = ''
let toastTimeout

function select(group, key, value) {
  for (const button of buttons(group)) button.setAttribute('aria-pressed', String(button.dataset[key] === value))
}

function setTheme(value) {
  document.documentElement.dataset.theme = value
  select('.themes', 'theme', value)
}

setTheme(document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
for (const button of buttons('.themes')) {
  button.onclick = () => {
    setTheme(button.dataset.theme)
    try { localStorage.setItem('ark-am:gallery-theme', button.dataset.theme) } catch {}
  }
}
for (const button of buttons('.views')) {
  button.onclick = () => {
    collection.dataset.view = button.dataset.view
    select('.views', 'view', button.dataset.view)
  }
}

function filter(category) {
  currentCategory = category
  select('.filters', 'category', category)
  const terms = search.value.toLowerCase().trim().split(/\s+/)
  let count = 0
  for (const design of designs) {
    const text = design.dataset.terms.toLowerCase()
    design.hidden = Boolean(category && category !== design.dataset.category) || terms.some(term => !text.includes(term))
    if (!design.hidden) count++
  }
  empty.hidden = count !== 0
  document.querySelector('#results').textContent = count + (count === 1 ? ' design' : ' designs') + ' shown'
}

for (const button of buttons('.filters')) button.onclick = () => filter(button.dataset.category)
search.oninput = () => filter(currentCategory)
empty.querySelector('button').onclick = () => {
  search.value = ''
  filter('')
  search.focus()
}
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && event.target !== search) {
    event.preventDefault()
    search.focus()
  }
})

for (const button of document.querySelectorAll('.copy')) {
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.url)
    } catch {
      window.prompt('Copy this public URL', button.dataset.url)
      return
    }
    const icon = button.querySelector('use')
    icon.setAttribute('href', '#check')
    setTimeout(() => icon.setAttribute('href', '#link'), 2000)
    toast.textContent = 'Public URL copied'
    clearTimeout(toastTimeout)
    toastTimeout = setTimeout(() => { toast.textContent = '' }, 2000)
  }
}
