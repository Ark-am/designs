import { useState } from 'react'
import { Bell, BellOff, RotateCcw, Vibrate } from 'lucide-react'
import './demo.css'

const modes = [
  ['Vibrate', Vibrate],
  ['Normal', Bell],
  ['Silent', BellOff],
]

function RingerDemo() {
  const [access, setAccess] = useState(true)
  const [ringer, setRinger] = useState('Normal')
  const [feedback, setFeedback] = useState('Choose a mode on the watch. Then turn access off and try again.')

  function select(mode) {
    if (!access && (mode === 'Silent' || ringer === 'Silent') && mode !== ringer) {
      setFeedback('No buzz. Android needs Do Not Disturb access to switch into or out of Silent.')
      return
    }
    setRinger(mode)
    setFeedback('One buzz! The phone confirmed that the ringer is set to ' + mode + '.')
  }

  return (
    <section className="case-demo ringer-demo" aria-label="Ringer simulation">
      <div className="ringer-watch" role="group" aria-label="Watch controls">
        {modes.map(([mode, Icon]) => (
          <button key={mode} type="button" aria-pressed={ringer === mode} onClick={() => select(mode)}>
            <Icon size={20} aria-hidden="true" /> {mode}
          </button>
        ))}
      </div>
      <div className="ringer-settings">
        <strong>Try the ringer demo</strong>
        <button type="button" role="switch" aria-label="Do Not Disturb access" aria-checked={access}
          onClick={() => {
            setAccess(!access)
            setFeedback('Try switching ' + (ringer === 'Silent' ? 'out of Silent.' : 'to Silent.'))
          }}>
          Do Not Disturb access <span>{access ? 'On' : 'Off'}</span>
        </button>
        <div role="status">
          <b>Phone ringer · {ringer}</b>
          <div>{feedback}</div>
        </div>
      </div>
    </section>
  )
}

function CropDemo() {
  const [position, setPosition] = useState(50)
  return (
    <section className="case-demo crop-demo" aria-label="Compare crop and expanded canvas">
      <figure>
        <img src="work/ark-image-lake.webp" style={{ objectPosition: position + '% center' }}
          alt="Movable portrait crop of an alpine lake with pine trees to the left and a canoe to the right" />
        <figcaption>Crop</figcaption>
      </figure>
      <figure>
        <img src="work/ark-image-expanded.webp" alt="Both the canoe and trees framed by a blurred background" />
        <figcaption>Expand canvas</figcaption>
      </figure>
      <div className="crop-settings">
        <label>
          Move crop
          <input type="range" min="0" max="100" value={position} onChange={event => setPosition(Number(event.target.value))}
            aria-valuetext={position === 50 ? 'Centered' : position + '% from the left'} />
        </label>
        <button type="button" onClick={() => setPosition(50)}>
          <RotateCcw size={16} aria-hidden="true" /> Recenter
        </button>
      </div>
    </section>
  )
}

export function Demo({ slug }) {
  if (slug === 'ark-link') return <RingerDemo />
  if (slug === 'ark-image') return <CropDemo />
  return null
}
