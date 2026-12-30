import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Plus, Minus } from 'lucide-react'
import { projects } from './projects'
import { services, site } from './services'
import Tools from './Tools'
import './home.css'

type Props = {
  showAll: boolean
  expand: (all: boolean) => void
  contact: (service?: number) => void
  service: number
  choose: (index: number) => void
}

const featured = ['ark-fom', 'ark-board', 'health-trek', 'growdie']
const work = [...projects].sort((a, b) => {
  const rank = (slug: string) => (featured.includes(slug) ? featured.indexOf(slug) : featured.length)
  return rank(a.slug) - rank(b.slug)
})
const number = (n: number) => String(n).padStart(2, '0')

function Sculpture({ service, choose }: Pick<Props, 'service' | 'choose'>) {
  const touch = useRef(0)
  const slide = services[service]
  const step = (amount: number) => choose((service + services.length + amount) % services.length)
  return (
    <div
      className="showcase"
      role="region"
      aria-roledescription="carousel"
      aria-label="Studio services"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') step(-1)
        if (event.key === 'ArrowRight') step(1)
      }}
    >
      <div
        className="object"
        onTouchStart={(event) => (touch.current = event.touches[0].clientX)}
        onTouchEnd={(event) => {
          const move = touch.current - event.changedTouches[0].clientX
          if (Math.abs(move) > 55) step(Math.sign(move))
        }}
      >
        <i />
        <i />
        <i />
        <i />
        <img
          key={slide.id}
          className={'glass ' + slide.id}
          src={'./' + slide.id + '.webp'}
          alt=""
          draggable="false"
          fetchPriority="high"
        />
      </div>
      <div className="slide-bar">
        <button className="round" onClick={() => step(-1)} aria-label="Previous service">
          <ArrowLeft />
        </button>
        <a
          aria-live="polite"
          href="#services"
          onClick={() => choose(service)}
          aria-label={'Explore ' + slide.name}
          className="figure-title"
        >
          <span className="mono">
            {number(service + 1)} <span>/ {number(services.length)}</span>
          </span>
          <strong>{slide.name}</strong>
        </a>
        <button className="round" onClick={() => step(1)} aria-label="Next service">
          <ArrowRight />
        </button>
      </div>
    </div>
  )
}

function Hero({ contact, service, choose }: Pick<Props, 'contact' | 'service' | 'choose'>) {
  return (
    <>
      <section className="hero wrap" aria-labelledby="intro">
        <div className="hero-info">
          <p className="kicker">
            Software studio <span>/</span> Atlanta, GA
          </p>
          <h1 id="intro">
            Software built
            <br />
            around you<span>.</span>
          </h1>
          <p className="intro-copy">
            We design and build custom software, mobile apps and cloud platforms for businesses across the US.
          </p>
          <div className="cta-row">
            <button className="pill hot" onClick={() => contact()}>
              Start a project <ArrowUpRight />
            </button>
            <a className="inline-link" href="#work">
              View work <ArrowDown />
            </a>
          </div>
        </div>
        <Sculpture service={service} choose={choose} />
      </section>
      <Tools />
    </>
  )
}

function ProjectCover({ image }: { image: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    if (ready) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setReady(true)
    }, { rootMargin: '160px 0px' })
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [ready])

  return (
    <div className="preview" ref={box}>
      {ready && <img src={'./' + image} width="1200" height="900" alt="" decoding="async" />}
    </div>
  )
}

function Portfolio({ showAll, expand }: Pick<Props, 'showAll' | 'expand'>) {
  return (
    <section id="work" aria-labelledby="portfolio-heading" className="wrap roomy">
      <div className="section-heading">
        <h2 id="portfolio-heading">
          {showAll ? 'All projects' : 'Selected work'}
          <span>.</span>
        </h2>
        <button
          className="inline-link"
          aria-expanded={showAll}
          aria-controls="project-grid"
          onClick={() => expand(!showAll)}
        >
          {showAll ? (
            <>
              Show featured <Minus />
            </>
          ) : (
            <>
              View all projects ({work.length}) <Plus />
            </>
          )}
        </button>
      </div>
      <div className="project-grid" id="project-grid">
        {work.slice(0, showAll ? work.length : featured.length).map((p) => (
          <a
            href={p.url}
            key={p.slug}
            className="project"
            onClick={(event) => {
              if (!event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey)
                history.replaceState(history.state, '', '#work')
            }}
          >
            <ProjectCover image={p.image} />
            <div className="project-title">
              <h3>{p.name}</h3>
              <span>{p.type}</span>
              <ArrowUpRight />
            </div>
            <p>{p.summary}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

function Expertise({
  service,
  choose,
  contact,
  openRow,
}: Pick<Props, 'service' | 'choose' | 'contact'> & { openRow: boolean }) {
  const active = services[service]
  return (
    <section id="services" className="wrap roomy line" aria-labelledby="service-heading">
      <div className="section-heading">
        <h2 id="service-heading">
          Our services<span>.</span>
        </h2>
      </div>
      <div className="capabilities">
        <div className="service-visual">
          <img key={service} src={'./' + active.id + '.webp'} alt="" loading="lazy" />
        </div>
        <div className="expertise">
          {services.map((entry, i) => {
            const open = openRow && service === i
            return (
              <div key={entry.id}>
                <h3>
                  <button
                    className="service-btn"
                    aria-expanded={open}
                    aria-controls={entry.id}
                    onClick={() => choose(i)}
                  >
                    <span className="mono">{number(i + 1)}</span>
                    {entry.name}
                    {open ? <Minus /> : <Plus />}
                  </button>
                </h3>
                <div hidden={!open} id={entry.id} className="service-detail">
                  <p>{entry.detail}</p>
                  <ul>
                    {entry.tools.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <button className="inline-link" onClick={() => contact(i)}>
                    Discuss a project <ArrowUpRight />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="wrap roomy">
        <div className="story">
          <div>
            <p className="kicker">About Ark-am</p>
            <h2 id="about-heading">
              A small team
              <br />
              in Atlanta<span>.</span>
            </h2>
            <p>
              Andalib Kibria and Mushfeq Noor Afsar founded Ark-am with experience in software, manufacturing
              and health science. That mix shapes the questions we ask before we write code.
            </p>
            <p>
              We start with a task your team does every day. Then we build a working version, put it in your
              hands and refine it with you.
            </p>
          </div>
          <div className="photo">
            <img
              src={`${import.meta.env.VITE_SHARED_MEDIA || './'}development.webp`}
              loading="lazy"
              alt="A team member working on a laptop at a wooden desk"
            />
          </div>
        </div>
        <dl className="facts">
          <div>
            <dt>7+</dt>
            <dd>Years building custom software</dd>
          </div>
          <div>
            <dt>26+</dt>
            <dd>Years of combined experience</dd>
          </div>
          <div>
            <dt>{number(projects.length)}</dt>
            <dd>Project case studies</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
const posts = [
  ['2026-12-07', 'Dec 7, 2026', 'Signing a PDF without uploading it', 'sign-pdf-without-uploading'],
  [
    '2026-12-04',
    'Dec 4, 2026',
    'Five things to prepare before hiring a developer',
    'Before-you-hire-a-developer',
  ],
]
const questions = [
  [
    'What can you build for us?',
    'We build web and mobile apps, internal tools and customer portals. We also design interfaces and help teams run their software in the cloud.',
  ],
  [
    'Who do you work with?',
    'We work with startups, growing companies and enterprises across the US. Some come to us with a new idea, others with an existing system they need to update.',
  ],
  [
    'How will we work together?',
    'First we agree on the problem, the budget and the timeline. We build in small steps, show you working software and use your feedback to decide what to tackle next.',
  ],
  [
    'How do you use AI?',
    'We use Claude for repetitive coding tasks and documentation. Our engineers review the code and make the technical decisions. We keep client data out of AI models.',
  ],
  [
    'Is the first consultation free?',
    'Yes. Tell us about the problem you want to solve and we’ll discuss a first step together. You can request a consultation below, email us or call our Atlanta office.',
  ],
]

function Insights() {
  return (
    <>
      <section id="insights" className="wrap roomy" aria-labelledby="writing-heading">
        <div className="section-heading">
          <h2 id="writing-heading">
            Insights<span>.</span>
          </h2>
          <a className="inline-link" href={site + '/blog'} target="_blank" rel="noreferrer">
            All articles <ArrowUpRight />
          </a>
        </div>
        {posts.map(([iso, date, title, slug]) => (
          <a key={slug} href={site + '/blog/' + slug} target="_blank" rel="noreferrer" className="post">
            <time className="mono" dateTime={iso}>
              {date}
            </time>
            <h3>{title}</h3>
            <ArrowUpRight />
          </a>
        ))}
      </section>
      <section className="wrap questions roomy line" aria-labelledby="faq">
        <h2 id="faq">
          FAQs<span>.</span>
        </h2>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question} name="questions">
              <summary>
                {question}
                <Plus />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}

export default function Home({ showAll, expand, service, choose, contact }: Props) {
  const [openRow, setOpenRow] = useState(true)
  return (
    <>
      <Hero
        contact={contact}
        service={service}
        choose={(index) => {
          choose(index)
          setOpenRow(true)
        }}
      />
      <Portfolio {...{ showAll, expand }} />
      <Expertise
        {...{ service, contact, openRow }}
        choose={(index) => {
          setOpenRow(index !== service || !openRow)
          choose(index)
        }}
      />
      <About />
      <Insights />
    </>
  )
}
