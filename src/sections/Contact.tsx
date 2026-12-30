import {ArrowUpRight, BriefcaseBusiness, CodeXml, Mail} from 'lucide-react'
import {useTranslation} from 'react-i18next'
import Section from '../components/Section'
import {links} from '../data/content'

export default function Contact(){
 const {t}=useTranslation()
 const socials=[
  {label:'GitHub',href:links.github,Icon:CodeXml},
  {label:'LinkedIn',href:links.linkedin,Icon:BriefcaseBusiness}
 ].filter(({href})=>href)

 return <Section id="contact" title={t('contactTitle')}>
  <div className="contact-panel">
   <div className="contact-intro">
    <p className="contact-description">{t('contactDescription')}</p>
   </div>
   <div className="contact-options">
    {links.email&&<a className="contact-email" href={`mailto:${links.email}`}>
     <span className="contact-icon"><Mail size={22} aria-hidden="true"/></span>
     <span className="contact-email-copy">
      <span className="contact-label">{t('emailLabel')}</span>
      <span className="contact-address">{links.email}</span>
     </span>
     <span className="contact-action">{t('emailCta')}<ArrowUpRight size={17} aria-hidden="true"/></span>
    </a>}
    {socials.map(({label,href,Icon})=><a className="contact-social" href={href} key={label} target="_blank" rel="noreferrer">
     <Icon size={19} aria-hidden="true"/>
     <span>{label}</span>
     <ArrowUpRight className="contact-social-arrow" size={16} aria-hidden="true"/>
    </a>)}
   </div>
  </div>
 </Section>
}
