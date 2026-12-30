import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Mail, Phone, X } from 'lucide-react'
import { services, email, phone, phoneLink, site } from './services'

type Props = { index: number; select: (n: number) => void; close: () => void }

export default function Contact({ index, select, close }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [message, setMessage] = useState('')
  const [name, setName] = useState('')
  const [service, setService] = useState(index)
  const request = 'Free consultation — ' + services[service].name
  const body = 'Hi Ark-am,\n\n' + message.trim() + '\n\n' + name.trim()
  useEffect(() => {
    const panel = dialog.current!
    panel.showModal()
    return () => panel.close()
  }, [])
  return (
    <dialog
      className="contact"
      ref={dialog}
      aria-labelledby="consult-title"
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="drawer">
        <div className="drawer-head">
          <p className="eyebrow">Contact Ark-am</p>
          <button aria-label="Close contact" onClick={close}>
            <X size={23} />
          </button>
        </div>
        <h2 id="consult-title">
          Free
          <br />
          consultation<i className="period">.</i>
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (!message.trim() || !name.trim()) return
            select(service)
            window.location.href =
              'mailto:' +
              email +
              '?subject=' +
              encodeURIComponent(request) +
              '&body=' +
              encodeURIComponent(body)
          }}
        >
          <label>
            Service
            <select value={service} onChange={(e) => setService(Number(e.target.value))}>
              {services.map((s, i) => (
                <option value={i} key={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Your name
            <input
              autoComplete="name"
              name="name"
              maxLength={80}
              required
              pattern=".*\S.*"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
            />
          </label>
          <label>
            Project details
            <textarea
              value={message}
              rows={4}
              maxLength={900}
              required
              onChange={(e) => {
                e.target.setCustomValidity(
                  e.target.value.trim() ? '' : 'Tell us a little about your project.',
                )
                setMessage(e.target.value)
              }}
              placeholder="What would you like to build or improve?"
            />
          </label>
          <button className="primary" type="submit">
            Open email draft <ArrowUpRight />
          </button>
          <p>
            Review and send in your email app, or use{' '}
            <a href={site + '/contact'} target="_blank" rel="noreferrer">
              Ark-am’s contact form
            </a>
            .
          </p>
        </form>
        <div className="direct">
          <a href={'mailto:' + email}>
            <Mail size={19} />
            {email}
          </a>
          <a href={phoneLink}>
            <Phone size={18} />
            {phone}
          </a>
        </div>
      </div>
    </dialog>
  )
}
