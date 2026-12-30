import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, ChevronDown, Copy, X } from 'lucide-react'
import { email, phone, phoneLink, services, site } from './services'
import './contact.css'

function brief(form: HTMLFormElement) {
  const fields = new FormData(form)
  const field = (key: string) => String(fields.get(key) ?? '').trim()
  const service = field('service') || 'General inquiry'
  const subject = 'Free consultation — ' + service
  const body = ['Hi Ark-am,', field('details'), field('name')].join('\r\n\r\n')
  return {
    href: 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body),
    text: [email, subject, '', body].join('\n'),
  }
}

type Props = { initialService?: number; close: () => void }

export default function Contact({ initialService, close }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const manual = useRef<HTMLTextAreaElement>(null)
  const [copy, setCopy] = useState<'idle' | 'copied' | 'manual'>('idle')
  const [text, setText] = useState('')
  const choice = initialService === undefined ? '' : (services[initialService]?.name ?? '')

  useLayoutEffect(() => {
    const opener = document.activeElement
    const modal = dialog.current!
    modal.showModal()
    return () => {
      modal.close()
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  useLayoutEffect(() => {
    if (copy === 'manual') {
      manual.current?.focus()
      manual.current?.select()
    }
  }, [copy])

  function validate(event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const input = event.currentTarget
    const message = input.name === 'name' ? 'Please enter your name.' : 'Please describe your project.'
    input.setCustomValidity(input.value.trim() ? '' : message)
  }

  async function copyBrief(form: HTMLFormElement) {
    if (!form.reportValidity()) return
    const { text } = brief(form)
    try {
      await navigator.clipboard.writeText(text)
      setCopy('copied')
    } catch {
      setText(text)
      setCopy('manual')
    }
  }

  return (
    <dialog
      className="inquiry"
      aria-labelledby="inquiry-title"
      ref={dialog}
      onClose={(event) => {
        if (!event.currentTarget.open) close()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      <div className="inquiry-sheet">
        <div className="inquiry-bar">
          <p className="inquiry-label">Free consultation</p>
          <button type="button" aria-label="Close contact" onClick={() => dialog.current?.close()}>
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        <h2 id="inquiry-title">
          Start a project<span>.</span>
        </h2>
        <form
          className="inquiry-fields"
          onChange={() => setCopy('idle')}
          onSubmit={(event) => {
            event.preventDefault()
            window.location.href = brief(event.currentTarget).href
          }}
        >
          <label>
            <span className="inquiry-label">Your name</span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              maxLength={80}
              placeholder="Full name"
              onInput={validate}
            />
          </label>
          <label>
            <span className="inquiry-label">Service</span>
            <span className="inquiry-select">
              <select name="service" defaultValue={choice}>
                <option value="">General inquiry</option>
                {services.map(({ id, name }) => (
                  <option key={id} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              <ChevronDown size={19} aria-hidden="true" />
            </span>
          </label>
          <label className="inquiry-wide">
            <span className="inquiry-label">Project details</span>
            <textarea
              name="details"
              placeholder="What would you like to build or improve?"
              onInput={validate}
              required
              rows={3}
              maxLength={900}
            />
          </label>
          <div className="inquiry-wide inquiry-actions">
            <button className="inquiry-draft" type="submit">
              Open email draft <ArrowUpRight size={20} aria-hidden="true" />
            </button>
            <button type="button" onClick={(event) => copyBrief(event.currentTarget.form!)}>
              {copy === 'copied' ? (
                <Check size={17} aria-hidden="true" />
              ) : (
                <Copy size={17} aria-hidden="true" />
              )}
              <span>{copy === 'copied' ? 'Brief copied' : 'Copy brief'}</span>
            </button>
          </div>
          <span className="inquiry-status" role="status">
            {copy === 'copied' ? 'Brief copied' : ''}
          </span>
          {copy === 'manual' && (
            <label className="inquiry-wide">
              <span className="inquiry-label">Select and copy your brief</span>
              <textarea ref={manual} readOnly rows={4} value={text} />
            </label>
          )}
        </form>
        <p className="inquiry-note">
          Review and send in your email app, or use{' '}
          <a href={site + '/contact'} target="_blank" rel="noreferrer">
            Ark-am’s contact form
          </a>
          .
        </p>
        <div className="inquiry-direct">
          <a href={'mailto:' + email}>
            {email}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href={phoneLink}>
            {phone}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </dialog>
  )
}
