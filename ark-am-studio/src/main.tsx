import { lazy, startTransition, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUp, ArrowUpRight, Menu, X } from 'lucide-react'
import './base.css'
import { email, phone, phoneLink, site } from './services'
import { projects } from './projects'
import Contact from './Contact'
import Home from './Home'

const Study = lazy(() => import('./Study'))
const sections = ['Work', 'Services', 'About', 'Insights']
const social = [
  ['LinkedIn', 'https://www.linkedin.com/company/ark-am-2021/'],
  ['Instagram', 'https://www.instagram.com/ark_am_2021/'],
  ['Facebook', 'https://www.facebook.com/arkam2021/'],
  ['X', 'https://x.com/ark_am_2021/'],
  ['GitHub', 'https://github.com/Ark-am/'],
]
const homeTitle = document.title

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Ark-am home">
      <img width="44" height="37" src="./symbol.svg" alt="" />
      ark-am
    </a>
  )
}

function Header({ talk, hash }: { talk: () => void; hash: string }) {
  const [open, toggle] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const head = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!open) return
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        toggle(false)
        trigger.current?.focus()
      }
    }
    function outside(event: Event) {
      if (!head.current?.contains(event.target as Node)) toggle(false)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])

  return (
    <header
      className="top"
      ref={head}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) toggle(false)
      }}
    >
      <div className="wrap top-inner">
        <Brand />
        <button
          ref={trigger}
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" aria-label="Main" data-open={open}>
          {sections.map((s) => (
            <a
              key={s}
              href={'#' + s.toLowerCase()}
              aria-current={hash === '#' + s.toLowerCase() ? 'location' : undefined}
            >
              {s}
              <ArrowUpRight size={22} />
            </a>
          ))}
        </nav>
        <button
          className="pill dark"
          onClick={() => {
            toggle(false)
            talk()
          }}
        >
          Let’s talk <ArrowUpRight />
        </button>
      </div>
    </header>
  )
}

function Footer({ talk }: { talk: () => void }) {
  return (
    <footer className="bottom">
      <div className="wrap">
        <div className="footer-call">
          <div>
            <p className="kicker">Contact the studio</p>
            <h2>
              Have a project
              <br />
              in mind<span>?</span>
            </h2>
          </div>
          <button className="pill hot" onClick={talk}>
            Start a project <ArrowUpRight />
          </button>
        </div>
        <div className="footer-main">
          <div>
            <Brand />
            <p>Atlanta, Georgia, USA</p>
          </div>
          <div>
            <a href={'mailto:' + email}>{email}</a>
            <a href={phoneLink}>{phone}</a>
          </div>
          <nav aria-label="Social">
            {social.map(([title, url]) => (
              <a key={title} href={url} target="_blank" rel="noreferrer">
                {title}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </nav>
          <button className="round" onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top">
            <ArrowUp />
          </button>
        </div>
        <div className="footer-fine">
          <span>© {new Date().getFullYear()} Ark-am LLC</span>
          <a href={site + '/privacy'}>Privacy</a>
          <a href={site + '/terms'}>Terms</a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const [hash, route] = useState(location.hash)
  const [inquiry, contact] = useState<{ service?: number } | null>(null)
  const [showAll, expand] = useState(false)
  const [service, choose] = useState(0)
  const project = projects.find((item) => item.url === hash)
  const previous = useRef<boolean | null>(null)
  const talk = () => contact({})
  useEffect(() => {
    function onHashChange() {
      contact(null)
      // Keep the current page in place until the case study is ready.
      startTransition(() => route(location.hash))
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])
  useLayoutEffect(() => {
    document.title = project ? project.name + ' — Ark-am case study' : homeTitle
    // A newly mounted page must be in place before jumping to a section.
    const jump = previous.current === null || previous.current || !!project
    previous.current = !!project
    if (project || !hash || hash === '#home') {
      window.scrollTo({ top: 0, behavior: jump ? 'instant' : 'auto' })
    } else {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: jump ? 'instant' : 'auto' })
    }
  }, [hash, project])
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        Skip to content
      </a>
      <Header hash={hash} talk={talk} />
      <main id="main" tabIndex={-1}>
        <Suspense
          fallback={
            <p role="status" className="wrap kicker" style={{ minHeight: 'calc(100svh - var(--header))' }}>
              Loading case study…
            </p>
          }
        >
          {project ? (
            <Study key={project.slug} project={project} />
          ) : (
            <Home {...{ showAll, expand, service, choose }} contact={(service) => contact({ service })} />
          )}
        </Suspense>
      </main>
      <Footer talk={talk} />
      {inquiry && <Contact initialService={inquiry.service} close={() => contact(null)} />}
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
