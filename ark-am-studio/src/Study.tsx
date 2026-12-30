import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react'
import { galleries } from './galleries'
import { projects, type Project } from './projects'
import { studies } from './studies'
import './study.css'

const number = (value: number) => String(value).padStart(2, '0')

function Gallery({ project }: { project: Project }) {
  const images = galleries[project.slug]
  const groups = [...new Set(images.map(({ group }) => group))]
  const dialog = useRef<HTMLDialogElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const [index, setIndex] = useState<number | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const shot = index === null ? null : images[index]

  useLayoutEffect(() => {
    if (index === null) return
    const box = dialog.current!
    if (!box.open) box.showModal()
    const view = viewport.current!
    view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2
    view.scrollTop = (view.scrollHeight - view.clientHeight) / 2
  }, [index, zoomed])

  function move(direction: number) {
    setZoomed(false)
    setIndex((current) => ((current ?? 0) + direction + images.length) % images.length)
  }

  return (
    <section id="screenshots" className="study-gallery" aria-labelledby="screenshots-title" tabIndex={-1}>
      <div className="study-row">
        <h2 id="screenshots-title">Screenshots</h2>
        <span className="study-label">{number(images.length)} images</span>
      </div>
      {groups.map((group) => {
        const items = images.filter((item) => item.group === group)
        const tall = project.slug === 'growdie' || group === 'Android'
        const columns = tall ? 4 : items.length === 4 ? 2 : 3
        return (
          <div className="study-group" key={group}>
            <h3 className="study-label">
              {group} <span>({number(items.length)})</span>
            </h3>
            <div className="study-sheets" data-tall={tall} data-columns={Math.min(items.length, columns)}>
              {items.map((item) => (
                <button
                  key={item.image}
                  aria-haspopup="dialog"
                  onClick={() => setIndex(images.indexOf(item))}
                >
                  <span className="study-mat">
                    <img src={'./' + item.image} loading="lazy" decoding="async" alt="" />
                  </span>
                  <span className="study-row">
                    {item.caption} <Maximize2 size={15} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )
      })}
      <dialog
        className="study-lightbox"
        aria-label={project.name + ' screenshots'}
        ref={dialog}
        onClose={() => {
          setIndex(null)
          setZoomed(false)
        }}
        onKeyDown={(e) => {
          if (e.metaKey || e.ctrlKey || e.altKey) return
          if (zoomed && e.target === viewport.current && e.key.startsWith('Arrow')) return
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault()
            move(e.key === 'ArrowRight' ? 1 : -1)
          }
          if (e.key === '+' || e.key === '=') setZoomed(true)
          if (e.key === '-' || e.key === '0') setZoomed(false)
        }}
      >
        {shot && (
          <>
            <div className="study-tools">
              <p aria-live="polite">
                <span>{shot.group}</span> {shot.caption}
              </p>
              <button aria-label={zoomed ? 'Zoom out' : 'Zoom in'} onClick={() => setZoomed(!zoomed)}>
                {zoomed ? <ZoomOut /> : <ZoomIn />}
              </button>
              <button aria-label="Close screenshot" onClick={() => dialog.current?.close()}>
                <X />
              </button>
            </div>
            <div
              ref={viewport}
              className="study-viewport"
              data-zoomed={zoomed}
              tabIndex={zoomed ? 0 : -1}
              aria-label="Screenshot viewer"
              role="region"
              onTouchStart={(e) => {
                const point = e.touches[0]
                start.current =
                  !zoomed && e.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null
              }}
              onTouchEnd={(e) => {
                if (!start.current) return
                const point = e.changedTouches[0]
                const dx = point.clientX - start.current.x
                const dy = point.clientY - start.current.y
                start.current = null
                if (Math.abs(dx) > Math.max(50, Math.abs(dy))) move(dx < 0 ? 1 : -1)
              }}
            >
              <div onClick={() => dialog.current?.close()}>
                <img
                  key={shot.image}
                  src={'./' + shot.image}
                  alt={shot.caption}
                  onClick={(e) => {
                    e.stopPropagation()
                    setZoomed(!zoomed)
                  }}
                />
              </div>
            </div>
            <div className="study-controls">
              <button aria-label="Previous screenshot" onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              <span className="study-label">
                {number((index ?? 0) + 1)} / {number(images.length)}
              </span>
              <button aria-label="Next screenshot" onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}

export default function Study({ project }: { project: Project }) {
  const data = studies[project.slug]
  const position = projects.findIndex((p) => p.slug === project.slug)
  const previous = projects[(position + projects.length - 1) % projects.length]
  const next = projects[(position + 1) % projects.length]
  const title = useRef<HTMLHeadingElement>(null)
  useLayoutEffect(() => {
    title.current?.focus({ preventScroll: true })
  }, [project.slug])

  function viewScreenshots() {
    const gallery = document.getElementById('screenshots')!
    gallery.focus({ preventScroll: true })
    gallery.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return (
    <article
      className="study wrap"
      data-project={project.slug}
      style={{ '--study-color': data.color } as CSSProperties}
    >
      <div className="study-index study-row study-label">
        <a href="#work">
          <ArrowLeft size={17} /> Back to portfolio
        </a>
        <span>
          Case study &nbsp; {number(position + 1)} / {number(projects.length)}
        </span>
      </div>
      <div className="study-heading">
        <h1 ref={title} tabIndex={-1} data-long={project.name.length > 11}>
          {project.name}
        </h1>
        <span className="study-label">{project.type}</span>
      </div>
      <div className="study-lead">
        <img src={'./' + project.image} width="1200" height="900" alt={project.name + ' preview'} />
        <div>
          <h2>{data.title}</h2>
          <p>{data.introduction}</p>
          <ul className="study-tech study-label">
            {project.technologies.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="study-links">
            <button onClick={viewScreenshots}>
              Screenshots <ArrowDown size={18} />
            </button>
            {data.product && (
              <a href={data.product[1]} target="_blank" rel="noreferrer">
                {data.product[0]} <ArrowUpRight size={17} />
              </a>
            )}
            {data.companion && (
              <a href={data.companion[1]} target="_blank" rel="noreferrer">
                {data.companion[0]} <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </div>
      </div>
      <dl className="study-facts">
        {data.facts.map(([value, label]) => (
          <div key={label}>
            <dt className="study-label">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <section className="study-story">
        <div>
          <p className="study-label">The challenge</p>
          <h2>{data.challenge}</h2>
        </div>
        <div>
          {data.story.map((copy) => (
            <p key={copy}>{copy}</p>
          ))}
        </div>
      </section>
      <section className="study-features" aria-label="Product features">
        {data.features.map(([name, text], i) => (
          <div key={name}>
            <span className="study-label">/ {number(i + 1)}</span>
            <h3>{name}</h3>
            <p>{text}</p>
          </div>
        ))}
      </section>
      <Gallery key={project.slug} project={project} />
      <nav className="study-neighbors" aria-label="Browse case studies">
        <a href={previous.url} aria-label="Previous case study">
          <span className="study-label">
            <ArrowLeft size={18} /> Previous
          </span>
          <strong>{previous.name}</strong>
        </a>
        <a href={next.url} aria-label="Next case study">
          <span className="study-label">
            Next <ArrowRight size={18} />
          </span>
          <strong>{next.name}</strong>
        </a>
      </nav>
    </article>
  )
}
