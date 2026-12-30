import {useEffect,useRef} from 'react'

export default function InteractionRipple(){
 const layerRef=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const layer=layerRef.current
  if(!layer)return
  const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)')
  let lastPointerTime=0
  let lastPointerTarget:EventTarget|null=null

  const createRipple=(x:number,y:number)=>{
   if(motionPreference.matches)return
   const ripple=document.createElement('span')
   ripple.className='interaction-ripple'
   ripple.style.left=`${x}px`
   ripple.style.top=`${y}px`

   const wave=document.createElement('span')
   wave.className='interaction-ripple__wave'
   const ring=document.createElement('span')
   ring.className='interaction-ripple__ring'
   ripple.append(wave,ring)

   for(let index=0;index<4;index+=1){
    const particle=document.createElement('span')
    particle.className='interaction-ripple__particle'
    particle.style.setProperty('--particle-angle',`${index*90}deg`)
    ripple.append(particle)
   }

   const removeRipple=(event:AnimationEvent)=>{
    if(event.target===ripple)ripple.remove()
   }
   ripple.addEventListener('animationend',removeRipple)
   ripple.addEventListener('animationcancel',removeRipple)
   layer.append(ripple)
  }

  const onPointerDown=(event:PointerEvent)=>{
   if(!event.isPrimary||(event.pointerType==='mouse'&&event.button!==0))return
   lastPointerTime=performance.now()
   lastPointerTarget=event.target
   createRipple(event.clientX,event.clientY)
  }

  const onClick=(event:MouseEvent)=>{
   if(event.detail!==0||event.target===lastPointerTarget&&performance.now()-lastPointerTime<800)return
   if(!(event.target instanceof Element))return
   const bounds=event.target.getBoundingClientRect()
   createRipple(bounds.left+bounds.width/2,bounds.top+bounds.height/2)
  }

  document.addEventListener('pointerdown',onPointerDown,{capture:true,passive:true})
  document.addEventListener('click',onClick,true)
  return ()=>{
   document.removeEventListener('pointerdown',onPointerDown,true)
   document.removeEventListener('click',onClick,true)
   layer.replaceChildren()
  }
 },[])

 return <div ref={layerRef} className="interaction-ripple-layer" aria-hidden="true"/>
}
