import {useEffect,useState} from 'react'
export function useTheme(){
 const [dark,set]=useState(()=>{try{const s=localStorage.getItem('theme');if(s)return s==='dark'}catch{}return matchMedia('(prefers-color-scheme: dark)').matches})
 useEffect(()=>{document.documentElement.classList.toggle('dark',dark);try{localStorage.setItem('theme',dark?'dark':'light')}catch{}},[dark])
 return {dark,toggle:()=>set(d=>!d)}
}
