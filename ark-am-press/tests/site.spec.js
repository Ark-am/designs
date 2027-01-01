import { test, expect } from '@playwright/test'
import { services } from '../src/company'
import { projects } from '../src/projects'
import { articles } from '../src/articles'

const routes = ['','services','projects','blog','about','contact','terms','privacy','ark-companion/privacy',
  ...services.map(s=>'services/'+s.slug), ...projects.map(p=>'projects/'+p.slug), ...articles.map(p=>'blog/'+p.slug)]

for (const width of [320,390,768,1024,1440]){
  test('All public routes and local assets at '+width, async ({page,baseURL})=>{
    await page.setViewportSize({width,height:850})
    const errors = []
    page.on('pageerror',error=>errors.push(error.message))
    page.on('console',m=>{ if(m.type()==='error') errors.push(m.text()) })
    page.on('response',r=>{if(r.status()>=400) errors.push(r.url())})
    expect(new Set(routes).size).toBe(44)
    await page.goto('./')
    for(const path of routes){
      if (path) await page.goto('#/'+path)
      const title = await page.locator('h1').innerText()
      expect(title, path).not.toMatch(/PAGE NOT FOUND/)
      const {links,overflow} = await page.evaluate(async ()=>{
        await document.fonts.ready
        await Promise.all([...document.images].map(i=>{i.loading='eager'; return i.decode()}))
        const links = [...document.querySelectorAll('a[href^="#/"]')].map(a=>a.hash.slice(2).split(/[?#]/)[0])
        const overflow = [...document.querySelectorAll('body *')].filter(el=>{
          const box = el.getBoundingClientRect()
          return box.width>0 && (box.left < -1 || box.right>innerWidth+1)
        }).map(el=>el.tagName+'.'+el.getAttribute('class'))
        return {links,overflow:document.documentElement.scrollWidth>innerWidth ? overflow : []}
      })
      for(const link of links) expect(routes, path+' to '+link).toContain(link)
      expect.soft(overflow, path+' at '+width).toEqual([])
      expect.soft(await page.evaluate(()=>document.documentElement.scrollWidth), path).toBe(width)
    }
    expect(errors).toEqual([])
    expect(await page.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family))).toEqual(
      expect.arrayContaining(['Bowlby One SC','DM Mono','Permanent Marker']))
    expect(page.url()).toContain(baseURL)
  })
}

test('Home, keyboard menu, portfolio, detail lightbox, refresh',async({page})=>{
  await page.setViewportSize({width:390,height:844})
  await page.goto('./')
  await page.getByRole('button',{name:'Change computer expression'}).press('Enter')
  await expect(page.getByRole('status')).toHaveText('Heart')
  const menu=page.getByRole('button',{name:'Open menu'})
  await menu.press('Enter')
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await menu.press('Enter')
  await page.getByRole('navigation').getByText('Portfolio').press('Enter')
  await expect(page.locator('main .project')).toHaveCount(11)
  await page.locator('.project').first().click()
  await expect(page).toHaveURL(/#\/projects\/ark-link$/)
  await page.reload()
  await page.getByRole('switch').click()
  await page.getByRole('button',{name:'Silent',exact:true}).click()
  await expect(page.getByRole('status')).toContainText('No buzz')
  await page.locator('.press-shot').first().press('Enter')
  const dialog=page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(dialog).toContainText('2 / 3')
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(page.locator('.press-shot').first()).toBeFocused()
  await page.getByText('Next up').click()
  await page.getByRole('slider').press('ArrowRight')
  await expect(page.getByRole('slider')).toHaveValue('51')
})

test('Blog search, filters, full article and original addresses',async({page})=>{
  await page.goto('#/blog')
  await expect(page.locator('.post')).toHaveCount(20)
  await page.getByRole('button',{name:'Security'}).click()
  await expect(page.locator('.post')).toHaveCount(1)
  await page.getByLabel('Search blogs').fill('Android')
  await page.getByText('Show all blogs').click()
  await page.getByLabel('Search blogs').fill('Ark-Sign')
  await page.locator('.post').first().click()
  await expect(page.getByText('Read the full article')).toHaveAttribute('href','https://ark-am.com/blog/sign-pdf-without-uploading')
  await page.goBack()
  await expect(page.getByLabel('Search blogs')).toHaveValue('Ark-Sign')
  await expect(page.locator('.post')).toHaveCount(1)
  for (const article of articles){
    const link=article.links.find(l=>l.label==='Read the full article')
    await page.goto('#'+new URL(link.url).pathname)
    await expect(page.locator('h1')).toHaveText(article.title)
  }
})

test('About slider, FAQ, free quote and contact options', async({page})=>{
  await page.goto('#/about')
  const slide = page.locator('.slide-img')
  const first = await slide.getAttribute('src')
  await page.getByRole('button',{name:'Next slide'}).click()
  await expect(slide).not.toHaveAttribute('src',first)
  await page.goto('#/services/custom-software')
  await page.locator('summary').first().press('Enter')
  await expect(page.locator('details[open]')).toHaveCount(1)
  await page.getByText('Get a Free Quote').click()
  await expect(page.getByRole('combobox')).toHaveValue('Custom Software Solutions')
  await page.getByText('Create Email').click()
  await expect(page.getByLabel('Your name')).toBeFocused()
  await expect(page.locator('main a[href^="mailto:"]')).toHaveAttribute('href','mailto:contact@ark-am.com')
  await expect(page.getByRole('link',{name:'Get Directions'})).toHaveAttribute('href',/^https:\/\/maps.app.goo.gl/)
  await page.route('https://www.google.com/maps/**',r=>r.fulfill({status:200,body:'Map'}))
  await page.getByText('Load Google Map').click()
  await expect(page.locator('iframe')).toHaveAttribute('src',/^https:\/\/www.google.com\/maps\/embed/)
})
