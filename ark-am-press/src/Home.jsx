import { ArrowUpRight, ArrowRight, Check, Star } from 'lucide-react'
import { Hero, Strip, Burst } from './Hero'
import { Tape } from './Brand'
import { FAQ, Stats, ServicePanels, Projects, Posts, Label } from './Sections'

const stats = [
  {value:'7+',label:'Years in software development'},
  {value:'26+',label:'Years of work experience'},
  {value:'5+',label:'Projects delivered'},
  {value:'2+',label:'Staff members'},
]
const values = [
  ['Proven expertise', 'We bring over seven years in software development and more than 26 years of professional experience across industries.', 'See our case studies', '#/projects'],
  ['Agile & transparent', 'We plan ten steps ahead, take the first one, then review the next nine with you. You see the product as it takes shape.', 'Read about our approach', '#/about#approach'],
  ['Client-centered', 'We work directly with you to decide where to spend and what can wait. As your priorities change, so does the plan.', 'Explore our services', '#/services'],
]
const credentials = [
  'Bachelor of Computer and Information Systems',
  'Full Stack Flex Web Development Certificate',
  'Manufacturing Engineering Diploma',
  'Engineering Pathways Diploma',
  'Bachelor of Health Science',
]
const questions = [
  ['What does Ark-am do?', 'We’re an Atlanta software company. We design and build digital products and the cloud infrastructure they run on.'],
  ['What services does Ark-am offer?', 'Our four services are custom software, mobile and web applications, cloud and DevOps engineering, and UI/UX design. Web and app development is our specialty.'],
  ['Where is Ark-am based?', 'Our home office is in Atlanta, Georgia. We work with clients all over the United States.'],
  ['Who does Ark-am build software for?', 'We work with startups launching a first product, growing businesses that need better tools, and enterprises updating existing systems.'],
  ['How much experience does the Ark-am team have?', 'We have over seven years of software development experience and more than 26 years of combined professional experience.'],
  ['Does Ark-am offer a free consultation?', 'Yes. We’ll discuss your idea, budget and timing, and help you decide where to start. Use the Contact Us page to request a free consultation.'],
  ['How do I get in touch with Ark-am?', 'Email contact@ark-am.com or call or text +1 470-855-0973. You can also start an email on our contact page.'],
  ['Who founded Ark-am?', 'Managing Director Andalib Kibria and Mushfeq Noor Afsar founded Ark-am together.'],
  ['Does Ark-am use AI to write software?', 'Our engineers use Claude by Anthropic for repetitive tasks, boilerplate and documentation. Our engineers make the decisions and write or review every line. We keep client data out of AI models.'],
].map(([question,answer]) => ({question,answer}))

export function Home() {
  return <>
    <Hero/>
    <Strip/>
    <Stats items={stats}/>
    <section className="wrap split section profession">
      <div className="copy">
        <Label>Our profession</Label>
        <h2>Custom software built around your business</h2>
        <p>We start with the way you work. Our developers get to know your market, then build web apps, mobile tools and cloud systems that can grow with you.</p>
        <p>We’re a small team with a big commitment to our clients. Praise be to God, Al-humdu-lillah, <span lang="ar" dir="rtl">الحمد لله</span></p>
        <a href="#/about" className="text-link">Meet Ark-am <ArrowRight/></a>
      </div>
      <div>
        <div className="pasted"><img src="company/team.webp" alt="Phone, stylus, mouse and earbuds at an Ark-am workstation" loading="lazy"/>
          <span className="note">Trusted agency<br/>USA based</span>
        </div>
        <ul className="promises">{['Client retention','Transparent pricing','Satisfaction guaranteed'].map(t => <li key={t}><Star size={22} fill="var(--orange)"/>{t}</li>)}</ul>
      </div>
    </section>
    <section aria-labelledby="services">
      <div className="section-title wrap">
        <div><Label>Our skill set</Label><h2 id="services">Services</h2><p>Consult · Design · Code · Present · Repeat</p></div>
        <Tape href="#/services" icon={<ArrowUpRight/>}>View All Services</Tape>
      </div>
      <ServicePanels/>
    </section>
    <section className="section wrap">
      <div className="section-title">
        <div><Label>Our featured work</Label><h2>Portfolio</h2></div>
        <Tape href="#/projects" icon={<ArrowUpRight/>}>View All Cases</Tape>
      </div>
      <Projects featured/>
    </section>
    <section className="values">
      <div className="wrap section">
        <Label>Our distinction</Label>
        <h2>What sets Ark-am apart</h2>
        <div className="trio">
          {values.map(([title,p,action,link]) => <div className="copy" key={title}>
            <Burst/><h3>{title}</h3><p>{p}</p>
            <a href={link} className="text-link">{action} <ArrowRight/></a>
          </div>)}
        </div>
      </div>
    </section>
    <section className="section wrap">
      <div className="section-title">
        <div><Label>Our insights</Label><h2>Recent blogs</h2><p>Notes from the Ark-am team</p></div>
        <Tape href="#/blog" icon={<ArrowUpRight/>}>View All Blogs</Tape>
      </div>
      <Posts recent/>
    </section>
    <section className="credentials">
      <div className="section wrap split">
        <div className="copy">
          <Label>Our credentials</Label>
          <h2>Client-centered, ethical engineers</h2>
          <p>Whether you’re starting fresh or updating a system you’ve used for years, we’ll keep the process simple and honest. Our work starts with your budget and deadline.</p>
          <Tape href="#/contact" color="lime" icon={<ArrowUpRight/>}>Free Consultation</Tape>
        </div>
        <div className="note-page">
          <h3>Our education</h3>
          <ul>{credentials.map(c => <li key={c}><Check/>{c}</li>)}</ul>
          <p><b>Innovate</b> with a mix of disciplines.</p>
          <p><b>Act</b> on what we learn together.</p>
        </div>
      </div>
    </section>
    <FAQ items={questions}/>
  </>
}
