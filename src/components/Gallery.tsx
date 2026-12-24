import { useState } from 'react'
import Photo from './Photo'
import { P } from '../data'
// Demo: "before" is the same photo with a filter. Set `before` to a real photo id for true transformations.
const looks=[{n:'Golden retriever: bath and brush',after:P.hero,before:P.hero},{n:'French bulldog: spa day',after:P.frenchie,before:P.frenchie},{n:'Cat: de-shed and tidy',after:P.cat,before:P.cat},{n:'Puppy: first trim',after:P.pup,before:P.pup},{n:'Beagle: wash and nails',after:P.beagle,before:P.beagle}]
export default function Gallery(){
 const [i,set]=useState(0),[x,setX]=useState(50),l=looks[i]
 return <section id="gallery" className="bg-forest text-cream"><div className="wrap"><h2>Drag to see the glow-up.</h2>
  <div className="relative max-w-3xl mx-auto aspect-[4/3] rounded-[2.5rem] overflow-hidden">
   <Photo id={l.after} alt={`After: ${l.n}`} w={1200} className="absolute inset-0 w-full h-full"/>
   <div className="absolute inset-0" style={{clipPath:`inset(0 ${100-x}% 0 0)`}}><Photo id={l.before} alt={`Before: ${l.n}`} w={1200} className={`w-full h-full ${l.before===l.after?'sepia brightness-75 contrast-75':''}`}/></div>
   <div aria-hidden className="absolute inset-y-0 w-1 bg-butter" style={{left:`${x}%`}}/>
   <span className="absolute top-4 left-4 bg-cream text-forest rounded-full px-4 py-1">Before</span><span className="absolute top-4 right-4 bg-butter text-forest rounded-full px-4 py-1">After</span>
   <input type="range" min="0" max="100" value={x} onChange={e=>setX(+e.target.value)} aria-label="Compare before and after" className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize peer"/>
  </div>
  <p className="text-center my-4">{l.n} (demo preview)</p>
  <div className="flex justify-center flex-wrap gap-3">{looks.map((g,k)=><button key={g.n} onClick={()=>{set(k);setX(50)}} aria-label={g.n} aria-pressed={k===i} className={`rounded-full border-4 ${k===i?'border-butter':'border-transparent'}`}><Photo id={g.after} alt="" w={150} className="w-16 h-16 rounded-full"/></button>)}</div>
 </div></section>
}
