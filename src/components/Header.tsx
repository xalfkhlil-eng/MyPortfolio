import {useState} from 'react'
import {Link} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {Menu,Moon,Sun,X} from 'lucide-react'
import {nav} from '../data/content'
import {useTheme} from '../hooks/useTheme'
export default function Header(){
 const {t,i18n}=useTranslation(),{dark,toggle}=useTheme(),[open,setOpen]=useState(false)
 return <header className="sticky top-0 z-10 bg-bg border-b border-line">
  <nav className="max-w-[1440px] mx-auto px-5 lg:px-20 py-4 flex flex-wrap items-center gap-4">
   <Link to="/" className="text-xl font-bold text-ink me-auto">MyPortfolio</Link>
   <div className={`${open?'flex':'hidden'} order-last w-full flex-col gap-3 lg:order-none lg:w-auto lg:flex lg:flex-row lg:gap-6`}>
    {nav.map(n=><Link key={n} to={`/${n}`} onClick={()=>setOpen(false)} className="hover:text-acc">{t(n)}</Link>)}
   </div>
   <select aria-label={t('language')} value={i18n.language} onChange={e=>i18n.changeLanguage(e.target.value)} className="bg-card border border-line rounded-lg p-2">
    <option value="en">EN</option><option value="ar">AR</option><option value="ckb">CKB</option></select>
   <button onClick={toggle} aria-label={t('theme')} aria-pressed={dark} className="p-2">{dark?<Sun size={20}/>:<Moon size={20}/>}</button>
   <button onClick={()=>setOpen(!open)} aria-label={t('menu')} aria-expanded={open} className="lg:hidden p-2">{open?<X/>:<Menu/>}</button>
  </nav></header>
}
