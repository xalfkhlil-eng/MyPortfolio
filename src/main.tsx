import {createRoot} from 'react-dom/client'
import {HashRouter,Routes,Route,Link} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import './localization/i18n'
import './styles/index.css'
import Header from './components/Header'
import InteractionRipple from './components/InteractionRipple'
import ContactLinks from './components/ContactLinks'
import Home from './pages/Home'
import {nav} from './data/content'
function App(){const {t}=useTranslation()
 return <HashRouter><Header/><Routes><Route path="/:section?" element={<Home/>}/></Routes><InteractionRipple/>
  <footer className="wrap flex flex-col gap-6"><p className="text-lg font-semibold text-ink">{t('closing')}</p><div className="flex flex-wrap gap-4">{nav.map(n=><Link key={n} to={`/${n}`}>{t(n)}</Link>)}</div><ContactLinks/><small>© {new Date().getFullYear()} MyPortfolio</small></footer></HashRouter>}
createRoot(document.getElementById('root')!).render(<App/>)
