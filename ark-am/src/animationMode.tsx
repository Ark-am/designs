import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Pause, X } from 'lucide-react'

const messages = {
  hardware: '3D is off for faster browsing.',
  slow: '3D was slowing down this page.',
  graphics: 'Your browser couldn’t display the 3D scene.',
  reduced: 'Your device has reduced motion turned on.',
  manual: 'You can turn them back on from the menu.',
}
type Reason = keyof typeof messages
type Pause = Extract<Reason, 'slow' | 'graphics' | 'manual'>

const preference = matchMedia('(prefers-reduced-motion: reduce)')
const preview = self !== top && window.name === 'soft-yard-preview'
const modeKey = 'ark-am:motion'
const noticeKey = 'ark-am:motion-dismissed'

function read(key: string) {
  try {
    return sessionStorage.getItem(key)
  } catch {
    return null
  }
}
function remember(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value)
  } catch {
    /* Private browsing can disable storage. */
  }
}

function initialMode(): Reason | null {
  if (preview) return null
  const saved = read(modeKey)
  if (saved === 'slow' || saved === 'manual' || saved === 'graphics') return saved
  if (saved === 'retry') return null
  // Only act on explicit low limits. Missing capabilities are common on fast devices.
  const { deviceMemory, hardwareConcurrency } = navigator as Navigator & { deviceMemory?: number }
  if ((deviceMemory && deviceMemory <= 2) || (hardwareConcurrency && hardwareConcurrency <= 2))
    return 'hardware'
  return null
}

export function useAnimationMode() {
  const [paused, setPaused] = useState(initialMode)
  const [reduced, setReduced] = useState(preference.matches)
  const reason = reduced ? 'reduced' : paused
  const lite = preview || reason !== null

  useEffect(() => {
    const change = () => setReduced(preference.matches)
    preference.addEventListener('change', change)
    return () => preference.removeEventListener('change', change)
  }, [])
  useLayoutEffect(() => {
    document.documentElement.dataset.motion = lite ? 'lite' : 'full'
  }, [lite])

  const pause = useCallback((why: Pause) => {
    remember(modeKey, why)
    remember(noticeKey, '')
    setPaused(why)
  }, [])
  const resume = () => {
    remember(modeKey, 'retry')
    remember(noticeKey, '')
    setPaused(null)
  }
  return { lite, reason: preview ? null : reason, pause, resume }
}

export type AnimationMode = ReturnType<typeof useAnimationMode>

export function scrollBehavior(): ScrollBehavior {
  return document.documentElement.dataset.motion === 'lite' ? 'instant' : 'smooth'
}

export function MotionNotice({ reason, resume }: { reason: Reason; resume: () => void }) {
  const [dismissed, setDismissed] = useState(() => read(noticeKey) === reason)
  const notice = useRef<HTMLDivElement>(null)
  function dismiss() {
    remember(noticeKey, reason)
    setDismissed(true)
  }
  useEffect(() => {
    if (dismissed) return
    const timeout = setTimeout(() => {
      if (!notice.current?.matches(':hover, :focus-within')) setDismissed(true)
    }, 12000)
    return () => clearTimeout(timeout)
  }, [dismissed])

  if (dismissed) return null
  return (
    <div className="motion-notice" ref={notice}>
      <Pause aria-hidden="true" size={19} fill="currentColor" />
      <div role="status" aria-live="polite">
        <strong>Animations paused</strong>
        <p>{messages[reason]}</p>
      </div>
      {reason !== 'reduced' && reason !== 'manual' && (
        <button className="retry-motion" onClick={resume}>
          Try animations
        </button>
      )}
      <button aria-label="Dismiss animation notice" onClick={dismiss}>
        <X size={18} />
      </button>
    </div>
  )
}
