import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Compass, MoveRight } from 'lucide-react'
import { motion } from 'framer-motion'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { company } from './data'

gsap.registerPlugin(ScrollTrigger)
const fade = { initial:{opacity:0,y:18}, whileInView:{opacity:1,y:0}, viewport:{once:true,amount:.15}, transition:{duration:.65,ease:[.22,1,.36,1]} }
const MotionLink = motion(Link)
function splitWords(node,key='word'){
  if(typeof node==='string') return node.split(/(\s+)/).map((part,i)=>/^\s+$/.test(part)?part:<span className="reveal-word" key={`${key}-${i}`}>{part}</span>)
  if(typeof node==='number') return node
  if(Array.isArray(node)) return node.map((child,i)=>splitWords(child,`${key}-${i}`))
  if(isValidElement(node)) return cloneElement(node,undefined,splitWords(node.props.children,key))
  return node
}
function WordReveal({as:Tag='h2',children,...props}){
  const heading=useRef(null)
  useEffect(()=>{
    const words=heading.current?.querySelectorAll('.reveal-word')
    if(!words?.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tween=gsap.fromTo(words,{autoAlpha:0,y:20},{autoAlpha:1,y:0,duration:.55,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:heading.current,start:'top 84%',once:true}})
    return()=>{tween.scrollTrigger?.kill();tween.kill()}
  },[])
  return <Tag ref={heading} {...props}>{splitWords(Children.toArray(children))}</Tag>
}
function Mark(){ return <span className="brand-mark" aria-hidden="true"><span/><span/><span/><span/></span> }
function Header(){
  const [open,setOpen]=useState(false)
  return <header className="header"><div className="nav-wrap"><Link className="brand" to="/" onClick={()=>setOpen(false)}><Mark/><span>{company.name}<small>COMPANY PROFILE</small></span></Link>
    <button className="menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    <nav className={open?'nav nav-open':'nav'} aria-label="Main navigation">{company.navigation.map(([label,path])=><NavLink key={path} to={path} end={path==='/'} className={({isActive})=>isActive?'nav-link active':'nav-link'} onClick={()=>setOpen(false)}>{label}</NavLink>)}<Link className="nav-cta" to="/contact" onClick={()=>setOpen(false)}>Let’s talk <ArrowUpRight size={15}/></Link></nav>
  </div></header>
}
function Footer(){return <footer className="footer"><div className="container"><div className="footer-top"><div><Link className="brand footer-brand" to="/"><Mark/><span>{company.name}<small>COMPANY PROFILE</small></span></Link><p className="footer-copy">Good work starts with a good conversation.</p></div><div className="footer-contact"><span className="eyebrow">START A CONVERSATION</span><a href={`mailto:${company.email}`}>{company.email}<ArrowUpRight size={15}/></a><span>{company.location}</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {company.name}. Sample company profile.</span><span>Thoughtfully made for what’s next.</span></div></div></footer>}
function SectionLabel({children}){return <div className="section-label"><span/>{children}</div>}
function Button({to,children,secondary=false}){return <Link to={to} className={secondary?'button button-secondary':'button'}>{children}<ArrowRight size={16}/></Link>}
function Home(){
  return <>
    <section className="hero"><div className="hero-image"/><div className="hero-shade"/><div className="container hero-inner"><div className="hero-copy"><div className="hero-kicker"><span className="kicker-line"/>A SAMPLE COMPANY PROFILE</div><WordReveal as="h1">Make room<br/>for <em>what?s next.</em></WordReveal><p>{company.intro}</p><div className="hero-actions"><Button to="/about">Discover Northstar</Button><a className="text-link" href="#approach">Explore our approach <ArrowDown size={15}/></a></div></div><div className="hero-note"><Compass size={17}/><span>Clarity in direction.<br/>Confidence in action.</span></div><div className="hero-index">01 <span/> 05</div></div></section>
    <section className="intro-section" id="approach"><div className="container intro-grid"><motion.div {...fade}><SectionLabel>A THOUGHTFUL PARTNER</SectionLabel><WordReveal>Progress is built<br/>with <em>purpose.</em></WordReveal></motion.div><motion.div className="intro-body" {...fade}><p className="lead">{company.introLead}</p><p>{company.introSupporting}</p><Button to="/about" secondary>Get to know us</Button></motion.div></div></section>
    <section className="services-band"><div className="container"><div className="section-heading"><div><SectionLabel>WHAT WE DO</SectionLabel><WordReveal>Expertise for the<br/><em>work ahead.</em></WordReveal></div><Link to="/services" className="circle-link" aria-label="Explore all services"><ArrowUpRight/></Link></div><div className="service-list">{company.services.map((service,i)=><MotionLink to="/services" className="service-row" key={service.number} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.5,delay:i*.08}} whileHover={{x:6}}><span className="service-number">{service.number}</span><div className="service-row-copy"><h3>{service.title}</h3><p>{service.summary}</p></div><MoveRight className="service-arrow"/></MotionLink>)}</div></div></section>
    <section className="approach-preview"><div className="container approach-preview-grid"><div className="approach-copy"><SectionLabel>HOW WE WORK</SectionLabel><WordReveal>Thoughtful from<br/><em>first question.</em></WordReveal><p>We make the work clear and collaborative, so teams can move forward with shared understanding and a practical next step.</p><Button to="/about" secondary>See our approach</Button></div><div className="approach-steps">{company.approach.slice(0,3).map((step,i)=><motion.div className="approach-step" key={step.number} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.45,delay:i*.1}}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></motion.div>)}</div></div></section>
    <section className="work-preview"><div className="container"><div className="section-heading work-heading"><div><SectionLabel>SELECTED WORK</SectionLabel><WordReveal>Ideas made <em>real.</em></WordReveal></div><Button to="/work" secondary>View sample work</Button></div><p className="work-intro">Illustrative scenarios show the kind of questions and process a project story can describe. They are placeholders, not client engagements.</p><div className="project-grid">{company.projects.slice(0,2).map((project,i)=><MotionLink to="/work" className={'project-card project-'+(i+1)} key={project.title} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.6,delay:i*.12}} whileHover={{y:-6}} whileTap={{scale:.99}}><div className="project-image"><img src={project.image} alt={project.alt}/><span className="project-go"><ArrowUpRight/></span></div><div className="project-meta"><div><h3>{project.title}</h3><span>{project.type}</span></div><span className="project-count">0{i+1}</span></div><p className="project-teaser">{project.brief}</p></MotionLink>)}</div></div></section>
    <section className="cta-section"><div className="container cta-inner"><div><SectionLabel>THE NEXT STEP STARTS HERE</SectionLabel><WordReveal>Have a good question?<br/><em>Let?s get into it.</em></WordReveal><p>Share what you are exploring. We?ll take it from there.</p></div><Button to="/contact">Start a conversation</Button><span className="cta-watermark">N.</span></div></section>
  </>
}
function PageHero({eyebrow,title,italic,copy}){return <section className="page-hero"><div className="container page-hero-inner"><SectionLabel>{eyebrow}</SectionLabel><WordReveal as="h1">{title}<br/><em>{italic}</em></WordReveal><p>{copy}</p></div></section>}
function About(){
  return <>
    <PageHero eyebrow="A LITTLE ABOUT US" title="Clear thinking." italic="Considered action." copy="A sample company story about helping organizations move forward with focus and care."/>
    <section className="about-story"><div className="container about-grid"><div className="about-photo"><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85" alt="Colleagues collaborating around a table"/><span>PEOPLE MAKE THE DIFFERENCE</span></div><div className="about-text"><SectionLabel>OUR STORY</SectionLabel><WordReveal>Built around<br/>better <em>possibilities.</em></WordReveal><p>{company.about}</p><p>Use this space to introduce the people behind your company, the experience you bring, and the kind of partner clients can expect. Keep the details specific to your real story.</p><div className="sample-note">SAMPLE COMPANY STORY ? replace with verified company information.</div></div></div></section>
    <section className="values-section"><div className="container"><div className="section-heading"><div><SectionLabel>WHAT GUIDES US</SectionLabel><WordReveal>Principles in <em>practice.</em></WordReveal></div><p className="section-aside">Good principles show up in the choices a team makes every day.</p></div><div className="values-grid">{company.principles.map((principle,i)=><motion.article className="value" key={principle.number} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.45,delay:i*.08}} whileHover={{y:-4}}><span>{principle.number}</span><h3>{principle.title}</h3><p>{principle.text}</p></motion.article>)}</div></div></section>
    <section className="process-section"><div className="container"><div className="process-heading"><SectionLabel>A CLEAR WAY OF WORKING</SectionLabel><WordReveal>From open question<br/>to <em>next step.</em></WordReveal><p>Each engagement is different. This sample process gives visitors a clearer sense of how collaboration can unfold.</p></div><div className="process-list">{company.approach.map((step,i)=><motion.article className="process-item" key={step.number} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.45,delay:i*.07}}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></motion.article>)}</div></div></section>
  </>
}
function Services(){
  return <>
    <PageHero eyebrow="OUR EXPERTISE" title="The right work." italic="The right way." copy="Practical expertise for organizations ready to make a thoughtful move forward."/>
    <section className="services-page"><div className="container">{company.services.map(service=><article className="service-detail" key={service.number}><span className="service-number">{service.number}</span><div className="service-detail-copy"><h2>{service.title}</h2><p className="service-summary">{service.summary}</p><p>{service.text}</p><div className="tags">{service.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className="deliverables"><h3>What this can include</h3><ul>{service.deliverables.map(item=><li key={item}>{item}</li>)}</ul></div></div><ArrowUpRight className="detail-arrow"/></article>)}</div></section>
    <section className="services-bottom"><div className="container"><div><SectionLabel>NOT SURE WHERE TO START?</SectionLabel><p>We can begin with the question you are trying to answer.</p></div><Button to="/contact">Talk with our team</Button></div></section>
  </>
}
function Work(){
  return <>
    <PageHero eyebrow="SELECTED WORK" title="Good ideas," italic="put to work." copy="A useful project story gives context, shows the thinking behind the work, and shares what the team learned."/>
    <section className="work-page"><div className="container work-page-grid">{company.projects.map((project,i)=><motion.article className="work-item" key={project.title} initial={{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.55,delay:i*.1}} whileHover={{y:-4}}><div className="work-image"><img src={project.image} alt={project.alt}/><span>0{i+1}</span></div><div className="project-meta"><div><h3>{project.title}</h3><span>{project.type}</span></div><ArrowUpRight size={18}/></div><div className="work-story"><div><span className="eyebrow">THE BRIEF</span><p>{project.brief}</p></div><div><span className="eyebrow">THE APPROACH</span><p>{project.approach}</p></div><div><span className="eyebrow">ILLUSTRATIVE LEARNING</span><p>{project.learning}</p></div></div><span className="scenario-label">{project.label}</span></motion.article>)}</div><div className="container sample-note work-note">SAMPLE PROJECT SCENARIOS ? these are illustrative placeholders, not client engagements or reported results.</div></section>
  </>
}
function Contact(){
  return <>
    <PageHero eyebrow="GET IN TOUCH" title="Let?s start" italic="somewhere." copy="Every good collaboration begins with a conversation. Tell us what you are thinking about."/>
    <section className="contact-section"><div className="container contact-grid"><div className="contact-main"><SectionLabel>WE?RE ALL EARS</SectionLabel><WordReveal>What are you<br/>thinking <em>about?</em></WordReveal><p>Share a little about the question, opportunity, or challenge on your mind. You do not need to have the whole brief figured out before getting in touch.</p><a className="contact-email" href={'mailto:'+company.email}>{company.email}<ArrowUpRight/></a><div className="sample-note">SAMPLE CONTACT DETAILS ? replace before publishing.</div></div><div className="contact-aside"><div><span className="eyebrow">EMAIL</span><a href={'mailto:'+company.email}>{company.email}</a></div><div><span className="eyebrow">PHONE</span><span>{company.phone}</span></div><div><span className="eyebrow">LOCATION</span><span>{company.location}</span></div><div className="contact-aside-note"><span className="eyebrow">A USEFUL FIRST NOTE</span><p>Tell us what you are working toward, what feels challenging, and who should be part of the conversation.</p></div></div></div></section>
    <section className="contact-process"><div className="container"><div className="section-heading"><div><SectionLabel>WHAT HAPPENS NEXT</SectionLabel><WordReveal>A simple place<br/>to <em>begin.</em></WordReveal></div><p className="section-aside">A first conversation is a chance to listen, understand the context, and decide together whether there is a useful next step.</p></div><div className="contact-steps">{company.contactSteps.map((step,i)=><motion.article className="contact-step" key={step.number} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.45,delay:i*.08}} whileHover={{y:-4}}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></motion.article>)}</div></div></section>
  </>
}
export default function App(){
  const location=useLocation()
  const lenisRef=useRef(null)
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis=new Lenis({autoRaf:false,anchors:true})
    lenisRef.current=lenis
    const update=()=>ScrollTrigger.update()
    const raf=time=>lenis.raf(time*1000)
    lenis.on('scroll',update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return()=>{gsap.ticker.remove(raf);lenis.off('scroll',update);lenis.destroy();lenisRef.current=null}
  },[])
  useEffect(()=>{lenisRef.current?.scrollTo(0,{immediate:true});ScrollTrigger.refresh()},[location.pathname])
  return <><Header/><main key={location.pathname}><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/work" element={<Work/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></main><Footer/></>
}
