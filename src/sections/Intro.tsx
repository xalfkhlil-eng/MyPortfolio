import {Fragment} from 'react'
import {ArrowDown,ArrowUpRight} from 'lucide-react'
import {Link} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import Section from '../components/Section'
import ContactLinks from '../components/ContactLinks'
import {links,skills} from '../data/content'
export default function Intro(){
 const {t}=useTranslation()
 const roleParts=t('role').split('Full-Stack')
 return <>
  <section id="home" className="wrap hero-section scroll-mt-16">
   <div className="hero-grid">
    <div className="hero-copy">
     <h1 className="hero-title">{roleParts.map((part,index)=><Fragment key={index}>{part}{index<roleParts.length-1&&<span className="hero-title-token" dir="ltr">Full-Stack</span>}</Fragment>)}</h1>
     <p className="hero-intro">{t('title')}</p>
     <p className="hero-bio">{t('intro')}</p>
     <div className="hero-actions">
      <Link className="btn primary hero-cta" to="/projects">{t('view')}<ArrowUpRight size={18} aria-hidden="true"/></Link>
      <Link className="btn hero-cta hero-cta-secondary" to="/contact">{t('talk')}</Link>
     </div>
     <ul className="hero-socials" aria-label={t('contact')}>
      {[
       {label:'GitHub',href:links.github,mark:'GH'},
       {label:'LinkedIn',href:links.linkedin,mark:'in'}
      ].filter(({href})=>href).map(({label,href,mark})=><li key={label}>
       <a className="hero-social-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>
        <span aria-hidden="true">{mark}</span>
       </a>
      </li>)}
     </ul>
    </div>
    <figure className="hero-portrait">
     <div className="hero-portrait-frame">
      <img className="hero-portrait-photo" src="/images/profile.png" alt={t('portraitAlt')} fetchPriority="high"/>
     </div>
     <span className="hero-portrait-orbit" aria-hidden="true"/>
    </figure>
   </div>
   <Link className="hero-scroll" to="/about"><span>{t('scroll')}</span><ArrowDown size={16} aria-hidden="true"/></Link>
  </section>
  <Section id="about" title={t('aboutTitle')}><p className="text-lg max-w-[720px]">{t('aboutText')}</p></Section>
  <Section id="skills" title={t('skillsTitle')}><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{Object.entries(skills).map(([k,v])=><div className="card" key={k}><h3 className="text-xl mb-3">{t(k)}</h3><ul>{v.map(s=><li key={s}>{s}</li>)}</ul></div>)}</div></Section>
 </>
}
