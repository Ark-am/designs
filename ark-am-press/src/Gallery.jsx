import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X, ZoomIn } from 'lucide-react'
import './gallery.css'

function Viewer({ images, captions, title, start, onClose }) {
  const modal = useRef(null)
  const touch = useRef(null)
  const [index, setIndex] = useState(start)
  const count = images.length

  useEffect(() => {
    modal.current.showModal()
  }, [])

  function step(direction) {
    setIndex(current => (current + direction + count) % count)
  }

  function swipe(event) {
    if (!touch.current || event.touches.length) return
    const dx = event.changedTouches[0].clientX - touch.current.clientX
    const dy = event.changedTouches[0].clientY - touch.current.clientY
    if (Math.abs(dx) > Math.max(45, Math.abs(dy))) step(dx < 0 ? 1 : -1)
    touch.current = null
  }

  return (
    <dialog className="press-viewer" ref={modal} aria-label={title || 'Image viewer'} onClose={onClose}
      onKeyDown={event => {
        if (event.key === 'ArrowRight') step(1)
        if (event.key === 'ArrowLeft') step(-1)
      }}
      onClick={event => {
        if (event.target === modal.current || event.target.classList.contains('press-viewer-stage')) {
          modal.current.close()
        }
      }}>
      <div className="press-viewer-tools">
        <a href={images[index]} target="_blank" rel="noreferrer" aria-label="Open full-size image in a new tab">
          Full size <ArrowUpRight size={20} aria-hidden="true" />
        </a>
        <button type="button" aria-label="Close image viewer" onClick={() => modal.current.close()} autoFocus>
          <X aria-hidden="true" />
        </button>
      </div>
      <div className="press-viewer-stage"
        onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null }}
        onTouchEnd={swipe}>
        <img key={index} src={images[index]} alt={captions[index] || `Image ${index + 1}`} />
      </div>
      <div className="press-viewer-nav">
        {count > 1 && <button type="button" aria-label="Previous image" onClick={() => step(-1)}>
          <ArrowLeft aria-hidden="true" />
        </button>}
        <div aria-live="polite" aria-atomic="true">
          {count > 1 && <b>{index + 1} / {count}</b>}
          {captions[index]}
        </div>
        {count > 1 && <button type="button" aria-label="Next image" onClick={() => step(1)}>
          <ArrowRight aria-hidden="true" />
        </button>}
      </div>
    </dialog>
  )
}

export function Gallery({ images, captions = [], portrait = false, title }) {
  const [start, setStart] = useState(null)
  const [expanded, setExpanded] = useState(false)
  if (!images?.length) return null
  const limit = portrait ? 8 : 6
  const visible = expanded ? images : images.slice(0, limit)

  return (
    <div className="press-gallery">
      <div className={portrait ? 'press-shots press-portrait' : 'press-shots'}>
        {visible.map((image, i) => (
          <button key={image} type="button" aria-haspopup="dialog" className="press-shot"
            aria-label={`Enlarge ${captions[i] || title || 'image'} (${i + 1} of ${images.length})`}
            onClick={() => setStart(i)}>
            <img loading="lazy" src={image} alt={captions[i] || title || ''} />
            <ZoomIn aria-hidden="true" size={20} />
          </button>
        ))}
      </div>
      {images.length > limit && <button type="button" className="press-show-more" aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Show fewer images' : `Show all ${images.length} images`}
      </button>}
      {start !== null && <Viewer images={images} captions={captions} start={start} title={title}
        onClose={() => setStart(null)} />}
    </div>
  )
}
