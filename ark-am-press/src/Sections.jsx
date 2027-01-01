import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, Search, X } from 'lucide-react'
import { Tape } from './Brand'
import { Burst } from './Hero'
import { services } from './company'
import { projects } from './projects'
import { articles } from './articles'

export function Label({children}) {
  return <div className="label"><Burst/>{children}</div>
}

export function Slider({images, captions, label, links}) {
  const [index,setIndex] = useState(0)
  function move(by){ setIndex(i => (i + by + images.length) % images.length) }
  const img = <img className="slide-img" alt={captions[index]} src={images[index]}/>
  return <div className="slider" role="region" aria-label={label} aria-roledescription="carousel"
    onKeyDown={e => { if(e.key === 'ArrowLeft') move(-1); if(e.key === 'ArrowRight') move(1) }}>
    <div className="pasted">
      {links ? <a href={links[index]}>{img}</a> : img}
    </div>
    <div className="slide-controls">
      <button onClick={() => move(-1)} aria-label="Previous slide"><ArrowLeft/></button>
      <span aria-live="polite">{index+1} / {images.length}<span className="sr"> {captions[index]}</span></span>
      <button onClick={() => move(1)} aria-label="Next slide"><ArrowRight/></button>
    </div>
  </div>
}

export function PageIntro({label, title, children, side}) {
  return <section className="page-intro torn">
    <div className={'wrap section ' + (side ? 'split' : '')}>
      <div className="copy">
        <Label>{label}</Label>
        <h1>{title}</h1>
        {children}
      </div>
      {side}
    </div>
  </section>
}

export function Stats({items}) {
  return <dl className="wrap stats">{items.map(({value,label}) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
}

export function FAQ({items}) {
  return <section className="section wrap faq">
    <h2>Frequently asked questions</h2>
    <div>
      {items.map(({question,answer}) => <details key={question}>
        <summary>{question}<Plus aria-hidden="true"/></summary>
        <p>{answer}</p>
      </details>)}
    </div>
  </section>
}

export function Consultation({title = 'Have a project in mind?'}) {
  return <aside className="consultation">
    <div className="section wrap">
      <h2>{title}</h2>
      <Tape href="#/contact" icon={<ArrowUpRight/>}>Free Consultation</Tape>
    </div>
  </aside>
}

export function ServicePanels({full=false}) {
  return <div className={'panels' + (full ? ' full' : '')}>
    {services.map(({slug,title,image,imageAlt,description,skills,tools},i)=>
      <section className="service-panel" key={slug} style={{'--index':i}}>
        <div className="wrap split section">
          <div className="copy">
            <p className="kicker">Service 0{i+1} / 04</p>
            <h2>{title}</h2>
            <p>{description}</p>
            {full && <ul>{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>}
            <Tape href={'#/services/' + slug} color={i<3?'lime':'orange'} icon={<ArrowUpRight/>} aria-label={'Learn more about ' + title}>Learn More</Tape>
          </div>
          <div className="service-image">
            <div className="pasted"><img src={image} alt={imageAlt} loading="lazy"/></div>
            {full && <p>{tools.join(' · ')}</p>}
          </div>
        </div>
      </section>
    )}
  </div>
}

export function Projects({featured=false}) {
  const selection = featured ? projects.slice(0,2) : projects
  return <div className={'project-grid' + (featured ? ' featured' : '')}>
    {selection.map((p,i) => <a className="project" key={p.slug} href={'#/projects/' + p.slug}>
      <div className="print">
        <img src={p.image} alt="" loading="lazy"/>
        <span>Case {String(projects.length-i).padStart(2,'0')}</span>
      </div>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <span className="text-link">View case study <ArrowUpRight/></span>
    </a>)}
  </div>
}

export function Posts({recent=false}) {
  const [query,setQuery] = useState(history.state?.query || '')
  const [filter,setFilter] = useState(history.state?.filter || 'All')
  useEffect(()=>{
    if (!recent) history.replaceState({...history.state,query,filter}, '')
  },[recent,query,filter])
  const categories = [...new Set(articles.map(a=>a.category))].sort()
  const matches = recent ? articles.slice(0,2) : articles.filter(a => {
    const search = [a.title,a.description,a.author,...a.tags,a.category].join(' ').toLowerCase()
    return (filter === 'All' || a.category===filter) && search.includes(query.trim().toLowerCase())
  })
  return <>
    {!recent && <div className="blog-controls">
      <div className="search">
        <Search aria-hidden="true"/><input type="text" value={query} onChange={e=>setQuery(e.target.value)}
          aria-label="Search blogs" placeholder="Title, topic or author"/>
        {query && <button aria-label="Clear search" onClick={()=>setQuery('')}><X/></button>}
      </div>
      <div className="filters" role="group" aria-label="Filter by category">
        {['All', ...categories].map(c => <button key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{c}</button>)}
      </div>
      <p role="status">{matches.length} {matches.length===1 ? 'article' : 'articles'}</p>
      {!matches.length && <div className="no-results"><p>No posts match your search.</p>
        <Tape onClick={()=>{setQuery('');setFilter('All')}}>Show all blogs</Tape></div>}
    </div>}
    <div className="post-list">
      {matches.map(a => <a key={a.slug} className="post" href={'#/blog/' + a.slug}>
        <div className="post-visual"><img src={a.image} loading="lazy" alt=""/></div>
        <div>
          <div className="post-info">{a.date} · {a.category}</div>
          <h3>{a.title}</h3>
          <p>{a.description}</p>
          <div className="tags">{a.tags.join(' · ')}</div>
        </div>
        <span className="read-arrow"><span className="sr">Read more</span><ArrowUpRight/></span>
      </a>)}
    </div>
  </>
}
