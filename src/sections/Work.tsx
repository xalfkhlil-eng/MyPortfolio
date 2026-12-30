import {useTranslation} from 'react-i18next'
import {ExternalLink} from 'lucide-react'
import Section from '../components/Section'
import ContactLinks from '../components/ContactLinks'
import {stayfinder} from '../data/content'
export default function Work(){
 const {t}=useTranslation()
 return <>
  <Section id="projects" title={t('projects')}>
   <article className="card featured-project">
    <a className="project-preview-link" href={stayfinder} target="_blank" rel="noreferrer" aria-label={t('github')}>
     <img className="project-preview-image" src="/images/stayfinder-preview.png" alt={t('overviewText')} />
    </a>
    <div className="project-content">
     <div className="project-copy">
      <h3 className="project-title">StayFinder</h3>
      <p className="project-description">{t('overviewText')}</p>
      <ul className="project-technologies" aria-label={t('skillsTitle')}>
       {['React','TypeScript','Node.js','Express.js','PostgreSQL'].map(tech=><li className="project-tech-badge" key={tech}>{tech}</li>)}
      </ul>
     </div>
     <a className="btn primary project-github-link" href={stayfinder} target="_blank" rel="noreferrer">
      {t('github')}<ExternalLink size={16} aria-hidden="true"/>
     </a>
    </div>
   </article>
  </Section>
  <Section id="experience" title={t('expTitle')}>{['uni','work'].map(k=><div className="card" key={k}><h3 className="text-xl">{t(k)}</h3><p>{t(k+'Text')}</p></div>)}</Section>
  <Section id="contact" title={t('contact')}><ContactLinks/></Section>
 </>
}
