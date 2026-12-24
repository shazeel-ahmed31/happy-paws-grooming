import { useEffect, useState } from 'react'
import { Menu, X, PawPrint } from 'lucide-react'
import { BIZ } from '../data'
const links=[['Home','home'],['About Us','about'],['Services','services'],['Our Gallery','gallery'],['Testimonials','testimonials'],['Contact','contact']]
export default function Nav(){
 const [open,setOpen]=useState(false),[solid,setSolid]=useState(false)
 useEffect(()=>{const f=()=>setSolid(scrollY>20);f();addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[])
 return <header className={`sticky top-0 z-50 transition ${solid||open?'bg-cream shadow-md':''}`}>
  <nav className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
   <a href="#home" className="flex items-center gap-2 font-display text-2xl font-extrabold"><PawPrint/>{BIZ.name}</a>
   <div className="hidden lg:flex items-center gap-6">{links.map(([n,i])=><a key={i} href={'#'+i} className="hover:underline underline-offset-8">{n}</a>)}<a href="#book" className="btn">Book Now</a></div>
   <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </nav>
  {open&&<div className="lg:hidden px-5 pb-5 grid gap-4">{[...links,['Book Now','book']].map(([n,i])=><a key={i} href={'#'+i} onClick={()=>setOpen(false)}>{n}</a>)}</div>}
 </header>
}
