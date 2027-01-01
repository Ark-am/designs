import { createRoot } from 'react-dom/client'
import '@fontsource/bowlby-one-sc/latin-400.css'
import '@fontsource/dm-mono/latin-400.css'
import '@fontsource/dm-mono/latin-500.css'
import '@fontsource/permanent-marker/latin-400.css'
import { useLayoutEffect, useSyncExternalStore } from 'react'
import './base.css'
import './hero.css'
import './pages.css'
import { Footer, Header } from './Brand'
import { Home } from './Home'
import { ServicesPage, PortfolioPage, BlogPage, AboutPage, ContactPage, NotFound } from './Pages'
import { Detail } from './Detail'
import { services, socials } from './company'
import { projects } from './projects'
import { articles, legal } from './articles'

const pages = {
  '': ['Custom software development in Atlanta, GA', Home],
  services: ['Services', ServicesPage, services],
  projects: ['Portfolio', PortfolioPage, projects],
  blog: ['Blogs', BlogPage, articles],
  about: ['About', AboutPage],
  contact: ['Contact Us', ContactPage],
}

function subscribe(listener) {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

function resolve(hash){
  const [path,anchor] = hash.slice(1).split('#')
  const [raw,query] = path.split('?')
  const address = raw.replace(/^\/+|\/+$/g,'')
  const [route='',slug,...extra] = address.split('/')
  const [label,Page,collection] = Object.hasOwn(pages,route) ? pages[route] : []
  let item
  if (!extra.length) {
    if (collection && slug) {
      item = collection.find(p=>p.slug === slug)
      // Keep original, mixed-case article addresses valid as hash links.
      if (!item && route === 'blog') {
        item = articles.find(a=>a.links.some(link=>link.url==='https://ark-am.com/blog/'+slug))
      }
    } else if (!slug) {
      if (Page) return {route, title:label, anchor, content:<Page params={new URLSearchParams(query)}/>}
    }
    if (!collection) item = legal.find(l=>l.slug===address)
  }
  if (item) return {route,title:item.title,content:<Detail item={item} route={route} label={label || 'Home'} collection={collection}/>}
  return {route,title:'Page not found',content:<NotFound/>}
}

function App(){
  const hash = useSyncExternalStore(subscribe, () => location.hash)
  const {route, title, anchor, content} = resolve(hash)
  useLayoutEffect(() => {
    document.title = title + ' | Ark-am'
    const target = document.getElementById(anchor || 'content')
    if (hash) target?.focus({preventScroll:true})
    if (history.state?.offset) window.scrollTo(0,history.state.offset)
    else if (anchor && target) target.scrollIntoView()
    else window.scrollTo(0,0)
    // Remember where readers left a long list when they open a detail page.
    function remember(e) {
      if (e.target.closest('a[href^="#/"]')) {
        history.replaceState({...history.state,offset:window.scrollY},'')
      }
    }
    document.addEventListener('click',remember)
    return () => document.removeEventListener('click',remember)
  }, [hash, title, anchor])
  return <>
    <a className="skip sr" href="#content" onClick={e=>{
      e.preventDefault()
      document.getElementById('content').focus()
    }}>Skip to content</a>
    <Header key={hash} route={route}/>
    <main key={'page'+hash} id="content" tabIndex={-1}>{content}</main>
    <Footer socials={socials}/>
  </>
}

history.scrollRestoration = 'manual'
createRoot(document.getElementById('root')).render(<App/>)
