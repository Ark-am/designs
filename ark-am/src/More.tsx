import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowRight, ArrowUp, ArrowUpRight, ChevronLeft, ChevronRight, Minus, Plus, X } from 'lucide-react'
import { goTo } from './motion'
import { email, phone, phoneLink, services, site } from './services'
import { projects } from './projects'
import './more.css'

type Props = { lite: boolean; index: number; select: (n: number) => void; contact: () => void }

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
const social = [
  ['LinkedIn', 'https://www.linkedin.com/company/ark-am-2021/'],
  ['Instagram', 'https://www.instagram.com/ark_am_2021/'],
  ['Facebook', 'https://www.facebook.com/arkam2021/'],
  ['X', 'https://x.com/ark_am_2021/'],
  ['GitHub', 'https://github.com/Ark-am/'],
]

function Services({ index, select }: Pick<Props, 'index' | 'select'>) {
  return (
    <section id="services" aria-labelledby="services-title">
      <div className="more-heading" data-reveal="">
        <div>
          <p className="more-label">Our services</p>
          <h2 id="services-title">
            Four services.
            <br />
            One team<span>.</span>
          </h2>
        </div>
        <p>From the first sketch to a live product, choose a service to see how we work.</p>
      </div>
      <div className="service-grid" data-reveal="">
        {services.map((service, i) => (
          <button
            className="service-card"
            key={service.id}
            style={{ '--color': service.accent } as CSSProperties}
            onClick={() => {
              select(i)
              goTo(1)
            }}
            aria-current={index === i ? 'true' : undefined}
          >
            <span className="service-art">
              <img loading="lazy" alt="" src={`./${service.id}.webp`} />
              {index === i && (
                <span className="now-showing">
                  <i />
                  Now showing
                </span>
              )}
            </span>
            <strong>{service.name}</strong>
            <span className="service-focus">{service.choices.map((choice) => choice[0]).join(' · ')}</span>
            <span className="service-summary">{service.detail}</span>
            <span className="more-action">
              Explore service <ArrowRight size={18} />
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}

function Work() {
  const [expanded, setExpanded] = useState(location.hash === '#work')
  const [selected, setSelected] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const project = selected === null ? null : projects[selected]

  useEffect(() => {
    if (project && dialog.current) {
      if (!dialog.current.open) dialog.current.showModal()
      dialog.current.scrollTop = 0
    }
  }, [project])

  function step(direction: number) {
    setSelected((n) => (n === null ? n : (n + direction + projects.length) % projects.length))
  }

  return (
    <section id="work" aria-labelledby="work-title">
      <div className="more-heading" data-reveal="">
        <div>
          <p className="more-label">Portfolio</p>
          <h2 id="work-title">
            {expanded ? 'All projects' : 'Selected work'}
            <span>.</span>
          </h2>
        </div>
        <button
          className="text-link"
          aria-controls="portfolio-grid"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? (
            <>
              Show fewer <Minus />
            </>
          ) : (
            <>
              All {projects.length} projects <Plus />
            </>
          )}
        </button>
      </div>
      <div className="project-grid" id="portfolio-grid" data-reveal="">
        {projects.slice(0, expanded ? projects.length : 3).map((p, i) => (
          <button className="project-card" key={p.slug} aria-haspopup="dialog" onClick={() => setSelected(i)}>
            <span>
              <img loading="lazy" alt="" src={`./${p.image}`} width="1200" height="900" />
            </span>
            <strong>
              {p.name} <ArrowUpRight />
            </strong>
            <span>{p.summary}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby="case-title"
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}
      >
        {project && (
          <div className="case-body">
            <button className="case-close" aria-label="Close project" onClick={() => dialog.current?.close()}>
              <X />
            </button>
            <img alt={`${project.name} preview`} src={`./${project.image}`} width="1200" height="900" />
            <div className="case-copy" aria-live="polite">
              <p className="more-label">{project.type}</p>
              <h2 id="case-title">
                {project.name}
                <span>.</span>
              </h2>
              <p>{project.description}</p>
              <strong>{project.technologies.join(' · ')}</strong>
              <div className="case-controls">
                <a
                  className="text-link"
                  href={project.url}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                    // Give the browser Back button a stable destination after the preview closes.
                    history.replaceState(history.state, '', '#work')
                    dialog.current?.close()
                  }}
                >
                  Full case study <ArrowRight />
                </a>
                <button aria-label="Previous project" onClick={() => step(-1)}>
                  <ChevronLeft />
                </button>
                <button aria-label="Next project" onClick={() => step(1)}>
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="studio-top" data-reveal="">
        <span>About us</span>
        <span>Atlanta, GA · USA</span>
      </div>
      <div className="studio-story" data-reveal="">
        <div>
          <div className="studio-logo">ark-am.</div>
          <i aria-hidden="true" />
          <h2 id="about-title">
            Small team.
            <br />
            Big reach<span>.</span>
          </h2>
        </div>
        <p>
          Andalib Kibria and Mushfeq Noor Afsar founded Ark-am in Atlanta. Our backgrounds span software,
          manufacturing and health science. When you bring us an idea, we start by learning how your business
          works. Then we build a piece you can try and decide together what comes next.
        </p>
      </div>
      <dl className="studio-facts" data-reveal="">
        <div>
          <dt>7+ years</dt>
          <dd>Building custom software</dd>
        </div>
        <div>
          <dt>26+ years</dt>
          <dd>Combined professional experience</dd>
        </div>
        <div>
          <dt>{projects.length} case studies</dt>
          <dd>From smartwatch apps to healthcare platforms</dd>
        </div>
      </dl>
    </section>
  )
}

function Journal() {
  return (
    <section id="blog" aria-labelledby="blog-title">
      <div className="more-heading" data-reveal="">
        <div>
          <p className="more-label">From the team</p>
          <h2 id="blog-title">
            Recent posts<span>.</span>
          </h2>
        </div>
        <a className="text-link" href={site + '/blog'}>
          All articles <ArrowUpRight />
        </a>
      </div>
      <div className="post-list" data-reveal="">
        {posts.map(([iso, date, title, slug]) => (
          <a key={slug} href={site + '/blog/' + slug}>
            <time dateTime={iso}>{date}</time>
            <strong>{title}</strong>
            <ArrowUpRight />
          </a>
        ))}
      </div>
      <div id="faq" className="more-faq" data-reveal="">
        <h2>
          FAQs<span>.</span>
        </h2>
        <div>
          {questions.map(([question, answer]) => (
            <details name="faq" key={question}>
              <summary>
                {question}
                <Plus size={22} />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer({ contact }: Pick<Props, 'contact'>) {
  return (
    <footer className="studio-footer">
      <div className="more-heading" data-reveal="">
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <button className="primary" onClick={contact}>
          Free consultation <ArrowRight />
        </button>
      </div>
      <div className="footer-info">
        <div>
          <a href={`mailto:${email}`}>{email}</a>
          <a href={phoneLink}>{phone}</a>
          <a href={site + '/contact#map'}>Atlanta, GA 30339, USA</a>
        </div>
        <div>
          {social.map(([name, url]) => (
            <a key={name} href={url}>
              {name}
            </a>
          ))}
        </div>
        <button onClick={() => goTo(0)}>
          Back to top <ArrowUp size={17} />
        </button>
      </div>
      <div className="footer-legal">
        <span>© {new Date().getFullYear()} Ark-am LLC</span>
        <a href={site + '/privacy'}>Privacy policy</a>
        <a href={site + '/terms'}>Terms of use</a>
      </div>
    </footer>
  )
}

export default function More({ index, select, contact, lite }: Props) {
  const container = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (lite || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.remove('awaiting-reveal')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -4%' },
    )
    const reveals = container.current?.querySelectorAll('[data-reveal]')
    reveals?.forEach((element) => {
      element.classList.add('awaiting-reveal')
      observer.observe(element)
    })
    return () => {
      observer.disconnect()
      reveals?.forEach((element) => element.classList.remove('awaiting-reveal'))
    }
  }, [lite])

  return (
    <div className="more" ref={container}>
      <Services index={index} select={select} />
      <Work />
      <About />
      <Journal />
      <Footer contact={contact} />
    </div>
  )
}
