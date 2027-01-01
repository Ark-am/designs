import { useState } from 'react'
import { ArrowUpRight, MoveRight } from 'lucide-react'
import { Tape } from './Brand'

export function Burst({ className = '' }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 76 76" fill="currentColor">
    <path d="m32 0 13 2-2 23L60 8l9 11-21 14 27-1-1 14-24-3 17 17-11 9-14-21-1 27-13-2 3-22-16 15-8-11 19-14-25 1 1-14 25 3L9 14l11-8 14 20Z"/>
  </svg>
}

function Computer() {
  const faces = ['Smile', 'Heart', 'Code', 'Wink']
  const [face,setFace] = useState(0)
  function tilt(event) {
    if (event.pointerType !== 'mouse') return
    const b = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--y', (event.clientX - b.left - b.width/2) / b.width * 18 + 'deg')
    event.currentTarget.style.setProperty('--x', (b.top + b.height/2 - event.clientY) / b.height * 16 + 'deg')
  }
  return <div className="machine">
    <svg className="rays" viewBox="0 0 100 90" aria-hidden="true" fill="currentColor">
      <path d="M78 50Q70 5 77 2q6-2 6 7l-3 37ZM58 58 15 17q-4-8 5-8l10 8 31 38Zm-11 15L1 67q-3 12 18 10l28-2Z"/>
    </svg>
    <svg className="stars" aria-hidden="true" viewBox="0 0 116 124" stroke="currentColor" strokeWidth="4" strokeLinejoin="round">
      <path fill="var(--green)" d="M69 4q0 41 38 46-35 0-51 46 2-42-39-47Q58 43 69 4Z"/>
      <path fill="var(--paper)" d="M24 72q0 20 18 24-17 3-22 22 0-18-17-23 16-2 21-23Z"/>
    </svg>
    <div className="computer-shadow" />
    <button type="button" className="computer" onPointerMove={tilt} onPointerLeave={e => {
      e.currentTarget.style.removeProperty('--x')
      e.currentTarget.style.removeProperty('--y')
    }} onClick={() => setFace((face+1) % faces.length)} aria-label="Click me! Change computer expression">
      <span className="computer-body">
        <img src="./computer.webp" width="1254" height="1254" alt="Vintage desktop computer with a pixel smile and purple keyboard" fetchPriority="high"/>
        {face > 0 && <svg className="expression" aria-hidden="true" viewBox="0 0 1254 1254">
          <defs>
            <radialGradient id="glass"><stop stopColor="#1e2025"/><stop offset="1" stopColor="#100e12"/></radialGradient>
            <pattern id="scan" width="2" height="5" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#090015" opacity=".18"/></pattern>
          </defs>
          <path fill="url(#glass)" d="M354 115Q552 74 782 151Q856 172 824 290L774 539Q770 615 668 594Q411 568 311 518Q250 497 288 355L328 172Q337 123 354 115"/>
          <g transform="translate(548 348) rotate(8) skewX(-3)" className="pixels">
            {face === 1 && <path fill="#ff79c9" d="M-23-96v-23h-87v23h-31v100h25v26h25v25h25v24h24v25h26v25h32v-25h26V79h24V55h25V30h25V4h25V-96h-31v-23H23v23H0v24h-23Z"/>}
            {face === 2 && <path stroke="#d3ff20" strokeWidth="29" fill="none" d="m-72-72-85 79 85 67M41-115l-82 226m113-183 85 79-85 67"/>}
            {face === 3 && <path fill="#d3ff20" d="M-110-100h34v104h-34zm151 44v32h95v-32zm-183 77h26v26h25v25h24v24H66V72h25V47h25V21h26v50h-26v26H91v24H66v9H-67v-9h-24V97h-25V71h-26Z"/>}
            <rect fill="url(#scan)" x="-200" y="-150" width="400" height="300"/>
          </g>
        </svg>}
      </span>
      <span className="click-doodle" aria-hidden="true">
        Click me!
        <svg viewBox="0 0 134 85" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4">
          <path d="M125 8C109 63 56 74 50 47 43 14 112 24 81 57 62 78 19 65 7 34m-3 23 2-26 22 10"/>
        </svg>
      </span>
    </button>
    <span className="sr" role="status">{faces[face]}</span>
  </div>
}

export function Hero() {
  return <section className="hero">
    <div className="wrap hero-content">
      <h1>We engineer<br/>digital <br/>products<br/><span>to scale.
        <svg aria-hidden="true" viewBox="0 0 440 32" preserveAspectRatio="none">
          <path d="M3 21Q167-9 438 10l-20 1 22 5-16 2Q243 8 71 24q137-7 260 3Q139 22 7 32l12-4-17 1 9-4-10-1Z"/>
        </svg>
      </span></h1>
      <Computer/>
      <div className="intro">
        <p>Custom software, web and mobile apps for startups, growing businesses, and enterprises across the USA.</p>
        <div className="actions">
          <Tape href="#/contact" icon={<ArrowUpRight strokeWidth={2.8}/>}>Free Consultation</Tape>
          <a className="text-link" href="#/projects">Browse Portfolio <MoveRight aria-hidden="true"/></a>
        </div>
      </div>
    </div>
  </section>
}

export function Strip() {
  const items = [['Custom software', 'custom-software'],['Mobile & web apps', 'mobile-web'],['Cloud & DevOps', 'cloud-devops'],['UI/UX design', 'design-layout']]
  return <div className="strip">
    {items.map(([name,slug]) => <a key={slug} href={'#/services/' + slug}><Burst/>{name}</a>)}
    <Burst/>
  </div>
}
