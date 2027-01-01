import { useEffect, useId, useRef, useState } from 'react'
import { Mail, Menu, X, ArrowUpRight, ArrowUp } from 'lucide-react'

export const nav = [['', 'Home'], ['services', 'Services'], ['projects', 'Portfolio'], ['blog', 'Blogs'], ['about', 'About']]
export const email = 'contact@ark-am.com'
export const phone = '+1 470-855-0973'
export const address = 'https://maps.app.goo.gl/9gL74eA8vaub2ftN6'

export function Wordmark() {
  const ink = useId()
  return <a className="brand" aria-label="Ark-am home" href="#/">
    <svg viewBox="0 0 218 84" aria-hidden="true" fill="currentColor">
      <defs><filter id={ink}>
        <feTurbulence baseFrequency=".18" numOctaves="3" result="noise" seed="35" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.3"/>
      </filter></defs>
      <g filter={'url(#' + ink + ')'} fillRule="evenodd" transform="rotate(-6 104 37)">
        <path d="M1 60 13 12l20 1 10 47-15 1-1-8-10 1-1 6zM19 42l6-1-3-17z"/>
        <path d="M46 58 43 10q43-7 40 15-1 8-10 12L84 55l-17 4-8-19 1 18zM58 21l1 10q11 0 9-7 0-5-10-3Z" />
        <path d="M85 57 87 9l15-1-2 19 11-20 18 1-17 24 13 25-17 1-8-18-1 17Z"/>
        <path d="M121 31l20-2 1 11-20 2Z"/>
        <path d="M137 58 148 12l18 1 9 46-14-1-1-7-9 1-1 7zM153 42h6l-3-17z"/>
        <path d="M173 59l4-44 13-1 5 19 9-17 12 2-2 47-13-3 2-22-8 15-5-1-4-16-1 23Z"/>
        <path d="M19 71Q100 52 201 70q-65-5-115 2l41 2-4 4Q80 73 42 78l6-4-28 3 4-3-9 2Z"/>
      </g>
    </svg>
  </a>
}

export function Tape({ children, href, color = 'orange', icon, className = '', ...rest }) {
  const Component = href ? 'a' : 'button'
  return <Component href={href} className={`tape ${color} ${className}`} {...rest}>
    <span>{icon && <i>{icon}</i>}{children}</span>
  </Component>
}

export function Header({ route }) {
  const [open, setOpen] = useState(false)
  const button = useRef(null)
  useEffect(() => {
    function escape(e) {
      if (e.key === 'Escape') { setOpen(false); button.current.focus() }
    }
    if (open) window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [open])
  return <header className="header" onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
  }}>
    <div className="wrap navbar">
      <Wordmark/>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'}
        ref={button} aria-controls="menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav id="menu" aria-label="Main" className={open ? 'expanded' : ''}>
        {nav.map(([path, label]) => <a href={'#/' + path} key={path} aria-current={route === path ? 'page' : undefined}
          onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <Tape color="plum" href="#/contact" icon={<Mail size={21} strokeWidth={2.5}/>}>Contact Us</Tape>
    </div>
  </header>
}

export function Footer({ socials }) {
  return <footer className="page-footer">
    <div className="wrap">
      <div className="footer-main">
        <div><Wordmark/><p>A new take on information technology. Custom software for companies across the USA.</p></div>
        <div><h3>Explore</h3>{nav.slice(0,3).map(([path, label]) => <a key={path} href={'#/' + path}>{label}</a>)}</div>
        <div><h3>Company</h3><a href="#/blog">Blogs</a><a href="#/about">About us</a><a href="#/contact">Contact us</a></div>
        <div><h3>Reach us</h3><a href="#/contact#map">Atlanta, GA 30339, USA</a><a href="tel:+14708550973">{phone}</a><a href={'mailto:' + email}>{email}</a></div>
      </div>
      <div className="social-links">{socials.map(item => <a key={item.label} href={item.url}>{item.label} <ArrowUpRight size={16}/></a>)}</div>
      <div className="footer-end">
        <p>© {new Date().getFullYear()} Ark-am LLC. All rights reserved.</p>
        <a href="#/privacy">Privacy Policy</a>
        <a href="#/terms">Terms of Use</a>
        <button onClick={() => window.scrollTo(0, 0)}>Back to top <ArrowUp size={18}/></button>
      </div>
    </div>
  </footer>
}
