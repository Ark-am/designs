import { useEffect, useRef, useState, type CSSProperties } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { projects, type Project } from './projects'
import { galleries } from './galleries'
import { studies } from './studies'
import { scrollBehavior } from './animationMode'
import './study.css'

type Gallery = (typeof galleries)[string]

function Lightbox({ images, initial, close }: { images: Gallery; initial: number; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const start = useRef(0)
  const [index, setIndex] = useState(initial)
  const [zoom, setZoom] = useState(false)
  const shot = images[index]
  function change(direction: number) {
    setZoom(false)
    setIndex((n) => (n + direction + images.length) % images.length)
  }
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      className="study-lightbox"
      ref={ref}
      aria-label="Project screenshots"
      onClose={close}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') change(1)
        if (e.key === 'ArrowLeft') change(-1)
      }}
    >
      <div className="viewer-tools">
        <p aria-live="polite">
          {shot.group} <span>/</span> {shot.caption}
        </p>
        <button aria-label={zoom ? 'Zoom out' : 'Zoom in'} onClick={() => setZoom(!zoom)}>
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
        <button aria-label="Close screenshot" onClick={() => ref.current?.close()}>
          <X />
        </button>
      </div>
      <div
        className={'viewer-image' + (zoom ? ' enlarged' : '')}
        key={index}
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close()
        }}
        onTouchStart={(e) => {
          start.current = e.touches[0].clientX
        }}
        onTouchEnd={(e) => {
          const offset = e.changedTouches[0].clientX - start.current
          if (!zoom && Math.abs(offset) > 55) change(offset < 0 ? 1 : -1)
        }}
      >
        <img src={'./' + shot.image} alt={shot.caption} onClick={() => setZoom(!zoom)} />
      </div>
      <div className="viewer-controls">
        <button aria-label="Previous screenshot" onClick={() => change(-1)}>
          <ChevronLeft />
        </button>
        <span>
          {index + 1} / {images.length}
        </span>
        <button aria-label="Next screenshot" onClick={() => change(1)}>
          <ChevronRight />
        </button>
      </div>
    </dialog>
  )
}

function ScreenshotGallery({ images, open }: { images: Gallery; open: (index: number) => void }) {
  const groups = [...new Set(images.map((s) => s.group))]
  return (
    <section className="study-gallery" id="screenshots">
      <p className="eyebrow">In the product</p>
      <h2>
        Screenshots<span>.</span>
      </h2>
      {groups.map((group) => {
        const items = images.filter((s) => s.group === group)
        return (
          <div className="shot-group" key={group}>
            <h3>
              {group} <span>{String(items.length).padStart(2, '0')}</span>
            </h3>
            <div className="shot-grid" data-layout={items.length <= 4 ? items.length : 0}>
              {items.map((shot) => (
                <button key={shot.image} onClick={() => open(images.indexOf(shot))} aria-haspopup="dialog">
                  <span className="shot-mat">
                    <img alt="" loading="lazy" decoding="async" src={'./' + shot.image} />
                  </span>
                  <span className="shot-caption">
                    {shot.caption}
                    <Expand size={17} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )
      })}
    </section>
  )
}

export default function CaseStudy({ project }: { project: Project }) {
  const [active, open] = useState<number | null>(null)
  const position = projects.indexOf(project)
  const data = studies[project.slug]
  const images = galleries[project.slug]
  const numbers = (n: number) => String(n).padStart(2, '0')
  const previous = projects[(position + projects.length - 1) % projects.length]
  const next = projects[(position + 1) % projects.length]
  const fom = project.slug === 'ark-fom'
  const featured = fom ? 3 : 0
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [])
  return (
    <div className="study" data-name={project.slug} style={{ '--accent': data.color } as CSSProperties}>
      <nav className="study-nav" aria-label="Case study">
        <a className="logo" aria-label="Ark-am home" href="#home">
          ark-am.
        </a>
        <a className="return-link" href="#work">
          <ArrowLeft />
          Back to portfolio
        </a>
        <span>
          Case study &nbsp; {numbers(position + 1)} / {numbers(projects.length)}
        </span>
      </nav>
      <main>
        <section className="study-hero">
          <div>
            <p className="eyebrow">{project.type}</p>
            <h1 ref={heading} tabIndex={-1} className={project.name.length > 12 ? 'long-name' : ''}>
              {project.name}
            </h1>
            <h2>{data.title}</h2>
            <p className="study-lede">{data.introduction}</p>
            <div className="study-actions">
              <button
                className="primary"
                onClick={() =>
                  document.getElementById('screenshots')?.scrollIntoView({
                    behavior: scrollBehavior(),
                  })
                }
              >
                Screenshots <ArrowDown />
              </button>
              {data.product && (
                <a className="text-link" href={data.product[1]} target="_blank" rel="noreferrer">
                  {data.product[0]} <ArrowUpRight />
                </a>
              )}
            </div>
          </div>
          <figure className="study-cover">
            <img
              src={'./' + project.image}
              alt={project.name + ' product preview'}
              width="1200"
              height="900"
            />
          </figure>
        </section>
        <dl className="study-stats">
          {data.facts.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <section className="study-story">
          <div>
            <p className="eyebrow">The design challenge</p>
            <h2>
              {data.challenge}
              <span>.</span>
            </h2>
            {data.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {fom && (
              <button className="text-link" aria-haspopup="dialog" onClick={() => open(4)}>
                See the three review questions <ArrowRight />
              </button>
            )}
          </div>
          <button
            className="story-media"
            aria-label={'Enlarge ' + images[featured].caption}
            aria-haspopup="dialog"
            onClick={() => open(featured)}
          >
            <img src={'./' + images[featured].image} loading="lazy" alt={images[featured].caption} />
            <i>
              <Expand size={19} />
            </i>
          </button>
        </section>
        <section className="study-features" aria-label="Features">
          {data.features.map(([name, text], i) => (
            <div key={name}>
              <span>{numbers(i + 1)}</span>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          ))}
        </section>
        <ScreenshotGallery images={images} open={open} />
        {data.companion && (
          <a className="text-link study-companion" href={data.companion[1]} target="_blank" rel="noreferrer">
            {project.name} on {data.companion[0]} <ArrowUpRight />
          </a>
        )}
      </main>
      <nav className="study-neighbors" aria-label="Browse case studies">
        <a href={previous.url} aria-label="Previous case study">
          <span>
            <ArrowLeft />
            Previous
          </span>
          <strong>{previous.name}</strong>
        </a>
        <a href={next.url} aria-label="Next case study">
          <span>
            Next
            <ArrowRight />
          </span>
          <strong>{next.name}</strong>
        </a>
      </nav>
      {active !== null && <Lightbox images={images} initial={active} close={() => open(null)} />}
    </div>
  )
}
