import {
  lazy, startTransition, Suspense, useEffect, useLayoutEffect, useRef, useState,
  type CSSProperties, type KeyboardEvent,
} from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Mail,
  Menu,
  Pause,
  Play,
  X,
} from 'lucide-react'
import { services, type Service } from './services'
import { chapters, goTo, usePresentation } from './motion'
import Backdrop from './Backdrop'
import More from './More'
import Contact from './Contact'
import './style.css'
import { useAnimationMode, MotionNotice, type AnimationMode } from './animationMode'
import './animationMode.css'
import { projects } from './projects'

const CaseStudy = lazy(() => import('./CaseStudy'))

function Headline({ lines, hero = false }: { lines: readonly string[]; hero?: boolean }) {
  const H = hero ? 'h1' : 'h2'
  return (
    <H>
      {lines.map((v, i) => (
        <span className="line" key={v}>
          <span>
            {v}
            {i === lines.length - 1 && <i className="period">.</i>}
          </span>
        </span>
      ))}
    </H>
  )
}

function Eyebrow({ num, children }: { num: number; children: string }) {
  return (
    <p className="eyebrow">
      <b>0{num}</b>
      {children}
    </p>
  )
}

type Controls = { index: number; select: (index: number) => void }
function Selector({ index, select }: Controls) {
  function move(e: KeyboardEvent<HTMLDivElement>) {
    const direction = ['ArrowLeft', 'ArrowUp'].includes(e.key)
      ? -1
      : ['ArrowRight', 'ArrowDown'].includes(e.key)
        ? 1
        : 0
    if (!direction) return
    e.preventDefault()
    const n = (index + direction + 4) % 4
    select(n)
    e.currentTarget.querySelectorAll('button')[n].focus()
  }
  const start = useRef<number | null>(null)
  const dragged = useRef(false)
  return (
    <div className="selector">
      <div
        className="track"
        role="radiogroup"
        aria-label="Choose your service"
        onKeyDown={move}
        onPointerDown={(e) => {
          start.current = e.clientX
          dragged.current = false
        }}
        onClickCapture={(e) => {
          if (dragged.current && e.detail) e.stopPropagation()
        }}
        onPointerUp={(e) => {
          if (start.current !== null && Math.abs(e.clientX - start.current) > 8) {
            dragged.current = true
            const { x, width } = e.currentTarget.getBoundingClientRect()
            const n = Math.floor(((e.clientX - x) * services.length) / width)
            if (n >= 0 && n < services.length) select(n)
          }
          start.current = null
        }}
        onPointerCancel={() => {
          start.current = null
        }}
        onPointerLeave={() => {
          start.current = null
        }}
      >
        <i className="slider" style={{ transform: 'translateX(' + index * 100 + '%)' }} />
        {services.map((s, i) => (
          <button
            key={s.id}
            role="radio"
            aria-label={s.name}
            aria-checked={index === i}
            tabIndex={index === i ? 0 : -1}
            onClick={() => select(i)}
          >
            <i style={{ background: s.dot }} />
            <span>{s.short}</span>
          </button>
        ))}
      </div>
      <span>
        Choose <span>your </span>service
      </span>
    </div>
  )
}

type HeaderProps = Controls & {
  mode: AnimationMode
  contact: () => void
  chapter: number
  below: boolean
  inverse: boolean
}
function Header({ index, select, contact, chapter, below, inverse, mode }: HeaderProps) {
  const [menu, setMenu] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!menu) return
    function outside(e: Event) {
      if (!nav.current?.contains(e.target as Node)) setMenu(false)
    }
    function close(e: globalThis.KeyboardEvent) {
      if (e.key === 'Escape') {
        setMenu(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', close)
    }
  }, [menu])
  function jump(n: number | string) {
    setMenu(false)
    goTo(n)
  }
  return (
    <header
      className={(inverse ? 'inverse ' : '') + (below ? 'compact ' : '') + (chapter !== 0 ? 'past-hero' : '')}
    >
      <button className="logo" aria-label="Ark-am home" onClick={() => jump(0)}>
        ark-am.
      </button>
      <nav ref={nav} aria-label="Main navigation">
        <button
          className="switcher"
          ref={trigger}
          aria-label="Switch service"
          aria-expanded={menu}
          aria-controls="services-menu"
          onClick={() => setMenu(!menu)}
        >
          <i className="toggle" />
          <span>Switch service</span>
          <ChevronDown size={15} strokeWidth={2.5} />
          <Menu className="mobile-icon" size={25} />
        </button>
        {menu && (
          <div id="services-menu" className="service-menu">
            {services.map((s, i) => (
              <button
                key={s.id}
                onClick={() => {
                  select(i)
                  jump(below ? 0 : chapter)
                }}
              >
                <i style={{ background: s.accent }} />
                {s.name}
                {i === index && <Check size={17} />}
              </button>
            ))}
            <hr />
            <button onClick={() => jump('services')}>
              All services <ArrowRight size={16} />
            </button>
            <button onClick={() => jump('work')}>
              Our work <ArrowRight size={16} />
            </button>
            <button onClick={() => jump('about')}>
              About <ArrowRight size={16} />
            </button>
            <button onClick={() => jump('blog')}>
              Blog <ArrowRight size={16} />
            </button>
            <hr />
            {mode.reason === 'reduced' ? (
              <p className="motion-preference">Reduced motion is on</p>
            ) : (
              <button
                onClick={() => {
                  setMenu(false)
                  trigger.current?.focus()
                  if (mode.lite) mode.resume()
                  else mode.pause('manual')
                }}
              >
                {mode.lite ? (
                  <>
                    Resume animations <Play size={16} />
                  </>
                ) : (
                  <>
                    Pause animations <Pause size={16} />
                  </>
                )}
              </button>
            )}
          </div>
        )}
        <button className="nav-link" onClick={() => jump('work')}>
          Our Work
        </button>
        <button className="nav-link" onClick={() => jump('about')}>
          About
        </button>
      </nav>
      {chapter > 0 && chapter !== 4 && !below && (
        <button className="small-contact" onClick={contact}>
          Free consultation <ArrowUpRight size={16} />
        </button>
      )}
      <button className="contact-icon" aria-label="Contact Ark-am" onClick={contact}>
        <Mail strokeWidth={1.8} />
      </button>
    </header>
  )
}

function Process({
  service,
  angle,
  turn,
  flat,
}: {
  service: Service
  angle: number
  turn: (angle: number) => void
  flat: boolean
}) {
  const [detail, show] = useState<number | null>(null)
  useEffect(() => show(null), [service])
  const dragStart = useRef({ x: 0, angle: 0 })
  const rotate = (n: number) => {
    show(null)
    turn(n)
  }
  return (
    <div className="process panel" data-step="4">
      <div className="copy">
        <Eyebrow num={4}>Our process</Eyebrow>
        <Headline lines={['How we', 'build it']} />
        <p className="description">
          {flat
            ? 'Choose a step to explore our process.'
            : 'Drag to turn the cartridge. Select a step to see how we work.'}
        </p>
        {!flat && (
          <div className="turn">
            <button aria-label="Rotate left" onClick={() => rotate(angle - Math.PI / 2)}>
              <ChevronLeft size={18} />
            </button>
            Drag to turn
            <button aria-label="Rotate right" onClick={() => rotate(angle + Math.PI / 2)}>
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
      <div
        className={'rotate-area' + (flat ? ' static' : '')}
        onPointerDown={(e) => {
          if (!flat) {
            dragStart.current = { x: e.clientX, angle }
            e.currentTarget.setPointerCapture(e.pointerId)
          }
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            rotate(dragStart.current.angle + (e.clientX - dragStart.current.x) / 65)
        }}
      />
      <div className="hotspots">
        {service.process.map(([title], i) => (
          <button aria-pressed={detail === i} onClick={() => show(detail === i ? null : i)} key={title}>
            <i />
            {title}
          </button>
        ))}
      </div>
      {detail !== null && (
        <div className="explain">
          <button aria-label="Close step" onClick={() => show(null)}>
            <X size={18} />
          </button>
          <strong>{service.process[detail][0]}</strong>
          <p>{service.process[detail][1]}</p>
        </div>
      )}
    </div>
  )
}

function Options({ service }: { service: Service }) {
  const [selected, choose] = useState(0)
  useEffect(() => choose(0), [service])
  return (
    <div className="panel options" data-step="2">
      <div className="copy">
        <Eyebrow num={3}>What we deliver</Eyebrow>
        <Headline lines={service.approach} />
        <p className="description" aria-live="polite">
          {service.choices[selected][1]}
        </p>
        <div className="choices">
          {service.choices.map(([label], i) => (
            <button key={i} aria-pressed={selected === i} onClick={() => choose(i)}>
              <i />
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function Home({ index, select, mode }: Controls & { mode: AnimationMode }) {
  const [angle, turn] = useState(0)
  const [contact, setContact] = useState(false)
  const { chapter, below, inverse } = usePresentation(index, angle, contact, mode)
  // The two photos share the fixed stage, so native lazy loading fetches
  // both at the top. Start each a chapter early and keep it on return trips.
  const [reached, setReached] = useState(0)
  useEffect(() => {
    setReached(previous => Math.max(previous, chapter))
  }, [chapter])
  const flat = mode.lite
  const service = services[index]
  const consult = () => setContact(true)
  useEffect(() => {
    if (chapter !== 3) turn(0)
  }, [chapter])
  return (
    <div
      className="app"
      style={{ '--accent': service.accent, '--secondary': service.secondary } as CSSProperties}
    >
      <a className="skip" href="#services">
        Skip to all services
      </a>
      <Header {...{ index, select, chapter, below, inverse, mode }} contact={consult} />
      <main>
        <div id="tour">
          <section id="stage" aria-label="Explore our services">
            <Backdrop lite={mode.lite} />
            <div className="device">
              <div className="ground-shadow" />
              {!mode.lite && <canvas aria-hidden="true" />}
              <img className="fallback" alt="" src={'./' + service.id + '.webp'} />
              {chapter === 0 && (
                <button
                  className="hardware-switch"
                  aria-label="Next service"
                  onClick={() => select((index + 1) % services.length)}
                />
              )}
            </div>
            <div className="panel hero" data-step="0">
              <Selector index={index} select={select} />
              <div key={index} aria-live="polite" className="intro">
                <Headline lines={service.headline} hero />
                <p className="lede">{service.intro}</p>
              </div>
              <div className="actions">
                <button className="primary" onClick={consult}>
                  Free consultation <ArrowRight />
                </button>
                <button className="text-link" onClick={() => goTo('work')}>
                  View work <ArrowUpRight />
                </button>
              </div>
              <button className="down" onClick={() => goTo(1)} aria-label="Explore the service">
                <ChevronDown size={22} />
              </button>
            </div>
            <div className="panel specs" data-step="1">
              <div className="copy">
                <Eyebrow num={2}>{service.name}</Eyebrow>
                <Headline lines={service.promise} />
                <p className="description">{service.detail}</p>
              </div>
              <dl>
                {service.stack.map((label, i) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{service.tools[i]}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Options service={service} />
            <Process service={service} {...{ angle, turn, flat }} />
            <div className="panel connect" data-step="6">
              <div className="brief">
                <Eyebrow num={5}>Free consultation</Eyebrow>
                <div className="picker">
                  {services.map((s, i) => (
                    <button key={s.id} aria-pressed={index === i} onClick={() => select(i)}>
                      <i style={{ background: s.accent }} />
                      {s.short}
                    </button>
                  ))}
                </div>
                <Headline lines={[service.name]} />
                <p className="description">{service.detail}</p>
                <button className="primary" onClick={consult}>
                  <i className="toggle" />
                  Start a project <ArrowRight />
                </button>
                <button className="text-link" onClick={() => goTo('work')}>
                  See our portfolio <ArrowUpRight size={17} />
                </button>
              </div>
            </div>
            <figure className="interlude">
              <img
                src={reached >= 1 ? './workstation.webp' : undefined}
                alt="Ark-am’s development desk with three screens"
                loading="lazy"
              />
              <figcaption>
                <p className="eyebrow">Inside Ark-am</p>
                <Headline lines={['A small team.', 'Big experience']} />
              </figcaption>
            </figure>
            <figure className="interlude">
              <img
                src={reached >= 2 ? (import.meta.env.VITE_SHARED_MEDIA || './') + 'development.webp' : undefined}
                alt="An Ark-am developer at work on a laptop"
                loading="lazy"
              />
              <figcaption>
                <p className="eyebrow">Our approach</p>
                <Headline lines={['Plan ahead.', 'Build in steps']} />
              </figcaption>
            </figure>
            <nav className="rail" aria-label="Tour sections">
              {chapters.map((name, i) => (
                <button
                  key={name}
                  aria-current={chapter === i ? 'step' : undefined}
                  aria-label={name}
                  onClick={() => goTo(i)}
                >
                  <span>{name}</span>
                  <i />
                </button>
              ))}
            </nav>
          </section>
        </div>
        <More lite={mode.lite} index={index} select={select} contact={consult} />
      </main>
      {contact && <Contact index={index} select={select} close={() => setContact(false)} />}
    </div>
  )
}

const homeTitle = document.title

function App() {
  const mode = useAnimationMode()
  const [index, select] = useState(0)
  const [hash, setHash] = useState(location.hash)
  const project = projects.find((p) => p.url === hash)
  useEffect(() => {
    function navigate() {
      startTransition(() => setHash(location.hash))
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  useLayoutEffect(() => {
    document.title = project ? project.name + ' — Case study | Ark-am' : homeTitle
    if (project || hash === '#home') window.scrollTo(0, 0)
    else if (hash === '#work') document.getElementById('work')?.scrollIntoView()
  }, [hash, project])
  return (
    <>
      <Suspense fallback={<p className="eyebrow" role="status">Loading case study…</p>}>
        {project ? (
          <CaseStudy key={project.slug} project={project} />
        ) : (
          <Home index={index} select={select} mode={mode} />
        )}
      </Suspense>
      {mode.reason && <MotionNotice key={mode.reason} reason={mode.reason} resume={mode.resume} />}
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
