import i18n from 'i18next'
import {initReactI18next} from 'react-i18next'
import en from './en.json'; import ar from './ar.json'; import ckb from './ckb.json'
const apply=(l:string)=>{document.documentElement.lang=l;document.documentElement.dir=l==='en'?'ltr':'rtl';try{localStorage.setItem('lang',l)}catch{}}
let lng='en';try{lng=localStorage.getItem('lang')||'en'}catch{}
i18n.on('languageChanged',apply)
i18n.use(initReactI18next).init({lng,fallbackLng:'en',resources:{en:{translation:en},ar:{translation:ar},ckb:{translation:ckb}}})
export default i18n
