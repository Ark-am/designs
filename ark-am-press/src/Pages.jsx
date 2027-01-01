import { useState } from 'react'
import { ArrowRight, ArrowUpRight, MapPin, Mail, Phone, MessageCircle, Send, Plus } from 'lucide-react'
import { Tape, address, phone, email } from './Brand'
import { FAQ, Stats, Slider, ServicePanels, Projects, Posts, Label, Consultation, PageIntro } from './Sections'
import { services, serviceOverview, about, socials } from './company'
import { projects } from './projects'

export function ServicesPage() {
  const overview = serviceOverview
  return <>
    <PageIntro title={overview.title} label="Services" side={<Slider label="Our services"
      images={services.map(s=>s.image)} captions={services.map(s=>s.title)} links={services.map(s=>'#/services/'+s.slug)}/>}>
      <p>{overview.description}</p>
      <div className="actions">
        <Tape href="#/contact" icon={<ArrowUpRight/>}>Free Quote</Tape>
        <a className="text-link" href="#/projects">View Our Work <ArrowRight/></a>
      </div>
    </PageIntro>
    <Stats items={overview.stats}/>
    <div className="section-title wrap">
      <div><Label>Our resume</Label><h2>Capabilities & skills</h2></div>
      <a className="qr" href="https://ark-am.com/"><img src={overview.qr} alt="Scan to visit ark-am.com"/></a>
    </div>
    <ServicePanels full/>
    <FAQ items={overview.faq}/>
    <Consultation/>
  </>
}

export function PortfolioPage(){
  const highlights = projects.slice(0,3)
  return <>
    <PageIntro title="Our portfolio" label="Work that speaks for itself" side={<Slider label="Featured projects"
      images={highlights.map(p=>p.image)} captions={highlights.map(p=>p.title)} links={highlights.map(p=>'#/projects/'+p.slug)}/>}>
      <p>Every project has a story. Explore the web and mobile products we’ve built, from a watch app to a study tool for manufacturing engineers.</p>
      <a href="#/contact" className="text-link">Discuss a project <ArrowRight/></a>
    </PageIntro>
    <section className="section wrap">
      <div className="section-title"><h2>Case studies</h2></div>
      <Projects/>
    </section>
    <Consultation/>
  </>
}

export function BlogPage(){
  return <>
    <PageIntro title="Blogs" label="Our insights"><p>Field notes, project stories and tutorials from the Ark-am team.</p></PageIntro>
    <section className="section wrap" aria-label="Articles">
      <h2 className="sr">Articles</h2>
      <Posts/>
    </section>
    <Consultation/>
  </>
}

export function AboutPage(){
  return <>
    <PageIntro title={about.title} label="Our ethos" side={<Slider label="Life at Ark-am" images={about.images} captions={about.imageAlts}/>}>
      {about.paragraphs.map((p,i)=><p key={i}>{p}</p>)}
      <details className="explain">
        <summary>What does halal mean? <Plus/></summary>
        <p>{about.halal}</p>
      </details>
    </PageIntro>
    <section className="section wrap">
      <div className="section-title"><div><Label>Our people</Label><h2>Who we are</h2></div></div>
      <div className="team-grid">
        {about.team.map(person=><article key={person.role}>
          <div className="portrait">
            <img src={person.image} alt={person.name} loading="lazy"/>
            <span>{person.group}</span>
          </div>
          <h3>{person.name}</h3>
          <p>{person.role}{person.alias && ' · '+person.alias}</p>
          <div className="social-links">
            {person.links.map(link=><a key={link.label} href={link.url}>{link.label}</a>)}
          </div>
          {person.available && <a className="text-link" href={'#/contact?role='+encodeURIComponent(person.role)}>Position available <ArrowUpRight/></a>}
          <img className="signature" src={person.signature} alt="" loading="lazy"/>
        </article>)}
      </div>
    </section>
    <section className="approach" id="approach">
      <div className="section wrap">
        <Label>Our approach</Label>
        <h2>How we work</h2>
        <div className="steps">{about.steps.map(({title,description,slug,image},i)=>
          <a key={slug} className="step" href={'#/services/'+slug}>
            <img src={image} alt="" loading="lazy"/>
            <div><span>Step 0{i+1}</span><h3>{title}</h3><p>{description}</p></div>
            <ArrowUpRight/>
          </a>
        )}</div>
      </div>
    </section>
    <section className="section wrap split story">
      <h2>Why “Ark-am”?</h2>
      <div className="copy">
        <p>Why not?</p>
        <details className="explain">
          <summary>Read the rest <Plus/></summary>
          {about.nameStory.map(p=><p key={p}>{p}</p>)}
          <a className="text-link" href={about.founder.url}>{about.founder.label} <ArrowUpRight/></a>
        </details>
      </div>
    </section>
    <Consultation/>
  </>
}

const mapURL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106135.12030968624!2d-84.49064388734662!3d33.7678358253758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f5045d6993098d%3A0x66fede2f990b630b!2sAtlanta%2C%20GA%2C%20USA!5e0!3m2!1sen!2sbd!4v1652969399030!5m2!1sen!2sbd'

function Inquiry({params}){
  const [draft, setDraft] = useState('')
  const role = about.team.find(p=>p.available && p.role === params.get('role'))?.role
  function compose(e){
    e.preventDefault()
    const fields = new FormData(e.currentTarget)
    const subject = fields.get('service') + ' — ' + fields.get('name')
    const body = [fields.get('message'),fields.get('name'),fields.get('email')].join('\n\n')
    const href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
    setDraft(href)
    window.location.href = href
  }
  return <form className="note-page inquiry" onSubmit={compose} onChange={()=>setDraft('')}>
    <h2>{role ? 'Join our team' : 'Free consultation'}</h2>
    <label>Your name<input name="name" autoComplete="name" required maxLength="90" pattern=".*\S.*"/></label>
    <label>Email address<input name="email" type="email" autoComplete="email" required maxLength="180"/></label>
    <label>What’s this about?
      <select name="service" defaultValue={role || params.get('service') || 'A new project'}>
        <option>A new project</option>
        {services.map(s=><option key={s.slug}>{s.title}</option>)}
        {about.team.filter(p=>p.available).map(p=><option key={p.role} value={p.role}>{p.role} position</option>)}
        <option>General inquiry</option>
      </select>
    </label>
    <label>Message<textarea name="message" rows={4} required maxLength="1200" placeholder="How can we help?"/></label>
    <Tape icon={<Send/>} type="submit">Create Email</Tape>
    <p role="status">{draft ? <>If your email app didn’t open, send your message to <a href={draft}>{email}</a>.</> : 'Opens a draft in your email app for you to review and send.'}</p>
  </form>
}

export function ContactPage({params}){
  const [mapOpen,setMapOpen] = useState(false)
  return <>
    <PageIntro label="Contact us" title="Let’s talk" side={<Inquiry params={params}/>}>
      <p>Email, text, call or visit our team in Atlanta.</p>
      <div className="contact-links">
        <a href={'mailto:'+email}><Mail/>{email}</a>
        <a href="tel:+14708550973"><Phone/>{phone}</a>
        <a href="sms:+14708550973"><MessageCircle/>Send a text</a>
        <a href={address}><MapPin/><span>4331 Orchard Valley Drive<br/>Atlanta, GA 30339, USA</span></a>
      </div>
      <div className="social-links">{socials.map(s=><a key={s.label} href={s.url}>{s.label}</a>)}</div>
    </PageIntro>
    <section id="map" className="section wrap">
      <div className="section-title">
        <div><Label>Find us in</Label><h2>Atlanta, GA</h2></div>
        <Tape icon={<ArrowUpRight/>} href={address}>Get Directions</Tape>
      </div>
      {mapOpen ? <iframe className="map" title="Map of Atlanta, Georgia" src={mapURL} allowFullScreen referrerPolicy="no-referrer-when-downgrade"/> :
        <button type="button" className="map map-cover" onClick={()=>setMapOpen(true)}>
          <span><MapPin/>Load Google Map</span>
        </button>}
    </section>
  </>
}

export function NotFound(){
  return <PageIntro label="404" title="Page not found"><Tape href="#/">Back to Home</Tape></PageIntro>
}
