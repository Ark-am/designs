import { useLayoutEffect, useRef, useState } from 'react'
import { scrollBehavior, type AnimationMode } from './animationMode'
import { frameHealth } from './frameHealth'

export const chapters = ['Home', 'Service', 'Solutions', 'Process', 'Consultation']
const stops = [0, 1, 2, 4, 6]
const clamp = (n: number) => Math.max(0, Math.min(n, 1))
function smooth(x: number) {
  const t = clamp(x)
  return t * t * (3 - 2 * t)
}
function mix(values: number[], t: number) {
  const start = Math.floor(t)
  const d = smooth((t - start - 0.18) / 0.64)
  return values[start] + ((values[start + 1] ?? values[start]) - values[start]) * d
}

export function goTo(chapter: number | string) {
  const behavior = scrollBehavior()
  if (typeof chapter === 'string') {
    document.getElementById(chapter)?.scrollIntoView({ behavior })
  } else {
    const height = document.getElementById('tour')!.offsetHeight
    const view = document.getElementById('stage')!.offsetHeight
    window.scrollTo({ top: ((height - view) * stops[chapter]) / 6.45, behavior })
  }
}

export function usePresentation(
  index: number,
  angle: number,
  contact: boolean,
  { lite, pause }: AnimationMode,
) {
  const [chapter, setChapter] = useState(0)
  const [below, setBelow] = useState(false)
  const [inverse, setInverse] = useState(false)
  const target = useRef({ index, angle, contact })
  const wake = useRef<(() => void) | null>(null)
  useLayoutEffect(() => {
    target.current = { index, angle, contact }
    wake.current?.()
  }, [index, angle, contact])

  useLayoutEffect(() => {
    const tour = document.getElementById('tour')!
    const stage = document.getElementById('stage')!
    const about = document.getElementById('about')!
    const container = stage.querySelector<HTMLElement>('.device')!
    const canvas = container.querySelector('canvas')
    const panels = Array.from(stage.querySelectorAll<HTMLElement>('[data-step]'))
    const tourNav = stage.querySelector<HTMLElement>('.rail')!
    const photos = Array.from(stage.querySelectorAll<HTMLElement>('.interlude'))
    const health = frameHealth()
    const mobile = matchMedia('(max-width: 740px) and (max-aspect-ratio: 6/5), (max-aspect-ratio: 10/11)')
    const preview = self !== top && window.name === 'soft-yard-preview'
    let loading = false
    let model: ReturnType<typeof import('./cartridge').createCartridge> | undefined
    let running = true,
      rendered = false,
      covered = false
    let pointerX = 0,
      pointerY = 0,
      lookX = 0,
      lookY = 0
    let selected = target.current.index,
      previous = selected,
      switchTime = 0
    let rotation = 0,
      time = 0,
      request = 0,
      lastPosition = -1,
      lastFrame = 0
    let width = 0,
      height = 0,
      travel = 0,
      size = 0,
      renderSize = 0

    function measure() {
      width = stage.offsetWidth
      height = stage.offsetHeight
      travel = tour.offsetHeight - height
      size = mobile.matches
        ? Math.min(width * 1.34, height * (height < 720 ? 0.557 : 0.625))
        : Math.min(width * 0.642, height * 0.96)
      renderSize = Math.min(1500, Math.ceil(size * Math.min(devicePixelRatio * 1.15, 1.85)))
      container.style.width = size + 'px'
      lastPosition = -1
      schedule()
    }
    function pointer(e: PointerEvent) {
      if (e.pointerType === 'touch') return
      pointerX = e.clientX / width - 0.5
      pointerY = e.clientY / height - 0.5
    }
    function updatePage(p: number) {
      const below = scrollY > travel + height * 0.65
      setBelow(below)
      const bounds = below && about.getBoundingClientRect()
      setInverse(bounds && bounds.top < height * 0.065 && bounds.bottom > height * 0.065)
      const location = Math.min(p, 6)
      const sameScene = location === Math.min(lastPosition, 6) && below === tourNav.inert
      lastPosition = p
      // Below the tour only the header needs to react to scrolling.
      if (sameScene) return
      tourNav.inert = below
      for (const el of panels) {
        const delta = location - Number(el.dataset.step)
        const opacity = 1 - smooth((Math.abs(delta) - 0.26) / 0.28)
        el.style.opacity = String(opacity)
        el.style.visibility = opacity < 0.001 ? 'hidden' : 'visible'
        el.inert = opacity < 0.5 || below
        el.style.translate = '0 ' + (lite ? 0 : -delta * (1 - opacity) * height * 0.25) + 'px'
      }
      let cover = 0
      photos.forEach((el, i) => {
        const distance = location - (i === 0 ? 3 : 5)
        const d = lite
          ? Math.round(distance)
          : Math.sign(distance) * smooth((Math.abs(distance) - 0.15) / 0.56)
        if (Math.abs(d) >= 1) {
          el.style.visibility = 'hidden'
          return
        }
        el.style.visibility = 'visible'
        el.style.transform = 'translate3d(0,' + -100 * d + '%,0)'
        el.style.setProperty('--parallax', d * 22 + '%')
        cover = 1 - Math.abs(d)
      })
      const step = stops.reduce(
        (a, v, i) => (Math.abs(location - v) < Math.abs(location - stops[a]) ? i : a),
        0,
      )
      setChapter(step)
      covered = cover >= 1
      document.documentElement.classList.toggle('covered', cover > 0.68)
      const hero = 1 - smooth((location - 0.12) / 0.68)
      const sweep = smooth((location - 0.18) / 0.68) * (1 - smooth((location - 2.5) / 0.6))
      const end = smooth((location - 4.8) / 0.97)
      const features = smooth((location - 1.22) / 0.56) * (1 - smooth((location - 2.36) / 0.55))
      stage.classList.toggle('no-hero', hero === 0)
      stage.classList.toggle('no-streams', sweep + end === 0)
      stage.classList.toggle('no-twists', features === 0)
      stage.style.setProperty('--hero', String(hero))
      stage.style.setProperty('--sweep', String(sweep))
      stage.style.setProperty('--closeup', String(1 - smooth((Math.abs(location - 4) - 0.45) / 0.55)))
      stage.style.setProperty('--end', String(end))
      stage.style.setProperty('--drift', String(clamp((location - 1) / 1.5)))
      stage.style.setProperty('--features', String(features))
      stage.style.setProperty('--zoom', String(1 + Math.min(1, location) * 0.5))
    }
    function schedule() {
      if (running && !request && !document.hidden) request = requestAnimationFrame(frame)
    }
    function visibilityChanged() {
      health.reset()
      if (document.hidden) {
        cancelAnimationFrame(request)
        request = 0
        stage.classList.add('resting')
      } else schedule()
    }
    function frame(now: number) {
      request = 0
      // Lite mode changes the visible panel as a single step. Interpolating
      // their opacity could leave the reader between two faded-out panels.
      const scroll = Math.max(0, (scrollY / Math.max(1, travel)) * 6.45)
      const raw = lite && scroll <= 6.45 ? Math.round(scroll) : scroll
      const gap = raw - lastPosition
      const ease = 1 - Math.exp(-(now - lastFrame) / 73)
      const interpolate =
        !lite && raw < 6.4 && lastPosition >= 0 && Math.abs(gap) < 0.45 && Math.abs(gap) > 0.0005
      const p = interpolate ? lastPosition + gap * ease : raw
      lastFrame = now
      const changed = p !== lastPosition
      if (changed) updatePage(p)
      if (interpolate) schedule()
      const resting = scrollY > travel + height || document.hidden || covered || target.current.contact
      const wasResting = stage.classList.contains('resting')
      stage.classList.toggle('resting', resting)
      if (resting) {
        health.reset()
        return
      }
      if (lite && !changed && !wasResting) return
      if (!lite && !model && !loading) {
        loading = true
        prepare().catch(fallback)
      }
      if (model && rendered && health.struggling(now)) {
        pause('slow')
        return
      }
      const dt = now - time
      if (model && !changed && dt < 15) {
        schedule()
        return
      }
      const a = lite ? 1 : 1 - Math.exp(-dt / 100)
      time = now
      lookX += (pointerX - lookX) * a
      lookY += (pointerY - lookY) * a
      rotation += (target.current.angle - rotation) * a
      if (target.current.index !== selected) {
        previous = selected
        selected = target.current.index
        switchTime = now
      }
      const u = !switchTime || lite ? 1 : clamp((now - switchTime) / 760)
      const t = Math.min(6, p)
      const fixed = 1 - smooth((Math.abs(t - 4) - 0.2) / 0.6)
      const phase = now * 0.001
      const float = lite ? 0 : 1 - fixed
      const cx = mobile.matches ? 50 : mix([65.85, 52, 66, 62, 56, 46, 31], t)
      const cy = mobile.matches
        ? mix([49.7, 51, 50, 50, 51, 45, 32], t)
        : mix([48.6, 54, 50, 52, 51, 52, 51], t)
      const scale = mix(
        mobile.matches ? [1, 0.78, 0.77, 0.95, 0.88, 0.8, 0.8] : [1, 1.03, 1, 1, 1.01, 1, 1.01],
        t,
      )
      const bob = (Math.sin(phase * 1.65) * 0.009 + lookY * 0.019) * float
      const bump = !lite && t < 1 ? Math.sin(t * Math.PI) * 0.135 : 0
      container.style.transform =
        'translate3d(' +
        ((cx * width) / 100 - size / 2 + lookX * size * 0.021 * float) +
        'px,' +
        ((cy * height) / 100 - size / 2 + bob * size) +
        'px,0) scale(' +
        (scale + bump - Math.sin(u * Math.PI) * 0.07) +
        ')'
      if (!model || !canvas) return
      const rz =
        mix([-0.245, 0.025, 0.173, 0.1, 0, -0.06, 0.176], t) +
        float * (0.018 * Math.sin(phase * 1.12) + lookX * 0.039)
      const rx =
        mix([-0.185, -0.065, -0.139, 0.06, 0, -0.08, -0.19], t) +
        float * (lookY * 0.156 + 0.025 * Math.sin(phase * 1.37))
      const ry =
        mix([-0.46, 0.385, -0.45, -0.17, 0, 0.27, 0.39], t) +
        float * (lookX * 0.26 + 0.045 * Math.sin(phase * 0.91)) +
        rotation * fixed
      const spin = (smooth((t - 0.07) / 0.88) + smooth((t - 1.11) / 0.82) + smooth(u)) * Math.PI * 2
      const knob = Math.sin(u * Math.PI)
      // The process view stays still between drags. Selection changes,
      // scrolling and resize events wake it without a permanent frame loop.
      if (fixed < 1 || u < 1 || Math.abs(target.current.angle - rotation) > 0.001) schedule()
      else health.reset()
      try {
        model.draw(u < 0.5 ? previous : selected, rx, ry + spin, rz, knob, renderSize)
      } catch {
        fallback()
        return
      }
      if (!rendered) {
        canvas.classList.add('ready')
        rendered = true
      }
    }
    function fallback() {
      if (running) pause('graphics')
    }
    async function prepare() {
      if (
        !canvas ||
        !canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
      ) {
        fallback()
        return
      }
      const [module] = await Promise.all([
        import('./cartridge'),
        document.fonts.load('900 80px "Inter Tight Variable"'),
      ])
      if (!running) return
      model = module.createCartridge(canvas)
      canvas.addEventListener('webglcontextlost', fallback)
      lastPosition = -1
      schedule()
    }
    measure()
    wake.current = schedule
    if (!preview) {
      window.addEventListener('resize', measure)
      window.addEventListener('scroll', schedule, { passive: true })
      document.addEventListener('visibilitychange', visibilityChanged)
      if (!lite) window.addEventListener('pointermove', pointer)
    }
    return () => {
      running = false
      wake.current = null
      cancelAnimationFrame(request)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('pointermove', pointer)
      document.removeEventListener('visibilitychange', visibilityChanged)
      canvas?.removeEventListener('webglcontextlost', fallback)
      canvas?.classList.remove('ready')
      document.documentElement.classList.remove('covered')
      model?.dispose()
    }
  }, [lite, pause])
  return { chapter, below, inverse }
}
