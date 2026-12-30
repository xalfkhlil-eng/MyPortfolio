import {useTranslation} from 'react-i18next'
import {links} from '../data/content'
export default function ContactLinks(){
 const {t}=useTranslation()
 return <ul className="flex flex-wrap gap-6">{([['GitHub',links.github],['LinkedIn',links.linkedin],['Email',links.email&&`mailto:${links.email}`]]).map(([n,u])=><li key={n}>{u?<a className="text-acc underline" href={u} target="_blank" rel="noreferrer">{n}</a>:<span>{n}: {t('add')}</span>}</li>)}</ul>
}
