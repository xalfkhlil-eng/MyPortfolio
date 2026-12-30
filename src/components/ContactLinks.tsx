import {BriefcaseBusiness, CodeXml, Mail} from 'lucide-react'
import {links} from '../data/content'
export default function ContactLinks(){
 const socials=[
  {label:'GitHub',href:links.github,Icon:CodeXml},
  {label:'LinkedIn',href:links.linkedin,Icon:BriefcaseBusiness}
 ].filter(({href})=>href)
 return <ul className="flex flex-wrap gap-5">
  {socials.map(({label,href,Icon})=><li key={label}>
   <a className="inline-flex items-center gap-2 text-acc underline underline-offset-4" href={href} target="_blank" rel="noreferrer">
    <Icon size={16} aria-hidden="true"/>{label}
   </a>
  </li>)}
  {links.email&&<li>
   <a className="inline-flex items-center gap-2 text-acc underline underline-offset-4" href={`mailto:${links.email}`}>
    <Mail size={16} aria-hidden="true"/>Email
   </a>
  </li>}
 </ul>
}
