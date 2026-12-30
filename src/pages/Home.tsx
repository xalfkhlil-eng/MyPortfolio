import {useEffect} from 'react'
import {useParams,useLocation} from 'react-router-dom'
import Intro from '../sections/Intro'
import Work from '../sections/Work'
export default function Home(){
 const {section='home'}=useParams(),{key}=useLocation()
 useEffect(()=>{document.getElementById(section)?.scrollIntoView()},[section,key])
 return <main><Intro/><Work/></main>
}
