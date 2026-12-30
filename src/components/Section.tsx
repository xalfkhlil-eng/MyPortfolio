import type {ReactNode} from 'react'
export default function Section({id,title,children}:{id:string;title?:string;children:ReactNode}){
 return <section id={id} className="wrap scroll-mt-16 flex flex-col gap-6">{title&&<h2 className="text-[28px] lg:text-4xl">{title}</h2>}{children}</section>
}
