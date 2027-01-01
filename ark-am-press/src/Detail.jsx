import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Copy } from 'lucide-react'
import { Tape } from './Brand'
import { FAQ, Consultation, PageIntro } from './Sections'
import { Gallery } from './Gallery'
import { Demo } from './Demo'

function CopyLink(){
  const [status, setStatus] = useState('')
  async function copy(){
    try {
      await navigator.clipboard.writeText(window.location.href)
      setStatus('Link copied')
    } catch {
      setStatus('Copy the URL from the address bar to share this post.')
    }
  }
  return <div className="copy-link"><button className="text-link" onClick={copy}><Copy size={18}/> Copy article link</button><span role="status">{status}</span></div>
}

export function Detail({item,route,label,collection}) {
  const blog = route === 'blog'
  const project = route === 'projects'
  const service = route === 'services'
  const next = collection && collection[(collection.indexOf(item)+1)%collection.length]
  const back = '#/' + (collection ? route : '')
  const original = blog && item.links.find(link=>link.url.startsWith('https://ark-am.com/blog/'))
  const resources = item.links.filter(link=>link!==original)
  return <>
    <article>
      <PageIntro title={item.title} label={<a href={back}><ArrowLeft size={19}/>{label}</a>} side={item.image &&
        <div className={'print detail-cover ' + route}><img src={item.image} alt={item.imageAlt || ''}/></div>}>
        {blog && <div className="post-info">{item.date} · {item.author} <br/>{item.tags.join(' · ')}</div>}
        <p>{item.description}</p>
        {service && <Tape icon={<ArrowUpRight/>} href={'#/contact?service='+encodeURIComponent(item.title)}>Get a Free Quote</Tape>}
        {project && item.links.length>0 && <Tape href={item.links[0].url} icon={<ArrowUpRight/>}>{item.links[0].label}</Tape>}
        {!collection && <Tape href={item.links[0].url} icon={<ArrowUpRight/>}>{item.links[0].label}</Tape>}
        {blog && <>
          {original && <a href={original.url} className="text-link">{original.label} <ArrowUpRight/></a>}
          <CopyLink/>
        </>}
      </PageIntro>
      <div className="section wrap reading">
        {project && <Demo slug={item.slug}/>}
        {item.sections.map((section,i) => <section key={i}>
          <h2>{section.title}</h2>
          {section.paragraphs.map((p,n)=><p key={n}>{p}</p>)}
          {section.bullets && <ul>{section.bullets.map(b=><li key={b}>{b}</li>)}</ul>}
          {section.images && <Gallery {...section}/>}
        </section>)}
        {service && <section>
          <h2>Skills & tools</h2>
          <ul>{item.skills.map(s=><li key={s}>{s}</li>)}</ul>
          <p>{item.tools.join(' · ')}</p>
        </section>}
        {resources.length > 0 && <section className="resources">
          <h2>{service ? 'Related case studies' : project ? 'Project links' : 'Further reading'}</h2>
          {resources.map(link=><a key={link.url} href={link.url}>{link.label} <ArrowUpRight/></a>)}
        </section>}
        <div className="reading-nav">
          <a className="text-link" href={back}><ArrowLeft/> {label}</a>
          {next && <a href={back+'/'+next.slug}>Next up <ArrowUpRight size={19}/><strong>{next.title}</strong></a>}
        </div>
      </div>
    </article>
    {item.faq && <FAQ items={item.faq}/>}
    {collection && <Consultation/>}
  </>
}
