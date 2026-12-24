import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronLeft, ChevronRight, Plus, Star } from 'lucide-react'
import Photo from './Photo'
import { packages, reviews, faqs } from '../data'
export function Pricing({pick}:{pick:(s:string)=>void}){
 return <section id="pricing" className="wrap"><h2>Packages for every coat.</h2>
  <div className="grid md:grid-cols-3 gap-5 items-center">{packages.map(p=><div key={p.name} className={`rounded-[2.5rem] p-8 ${p.best?'bg-forest text-cream md:py-14':'bg-white'}`}>
   {p.best&&<p className="inline-block bg-butter text-forest rounded-full px-3 py-1 mb-3 font-bold">Recommended</p>}
   <h3 className="text-3xl">{p.name}</h3><p className="text-4xl font-display my-4">Rs {p.price.toLocaleString()}</p>
   <ul className="space-y-2 mb-6">{p.items.map(x=><li key={x} className="flex gap-2"><Check/>{x}</li>)}</ul>
   <button onClick={()=>pick(p.name)} className={`btn ${p.best?'!bg-butter !text-forest':''}`}>Book {p.name}</button></div>)}</div>
  <p className="mt-6">Final price may vary with breed, size, coat condition and grooming needs.</p></section>
}
export function Testimonials(){
 const [i,set]=useState(0),r=reviews[i],go=(d:number)=>set((i+d+reviews.length)%reviews.length)
 return <section id="testimonials" className="bg-peach"><div className="wrap text-center"><h2>Happy tails, happy humans.</h2>
  <AnimatePresence mode="wait"><motion.figure key={i} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} className="max-w-2xl mx-auto">
   <Photo id={r.photo} alt={r.pet} w={200} className="w-24 h-24 rounded-full mx-auto"/>
   <div className="flex justify-center my-4" aria-label="5 out of 5 stars">{[0,1,2,3,4].map(s=><Star key={s} fill="currentColor"/>)}</div>
   <blockquote className="text-2xl md:text-3xl font-display">“{r.text}”</blockquote><figcaption className="mt-4">{r.who}, with {r.pet}</figcaption></motion.figure></AnimatePresence>
  <div className="flex justify-center gap-4 mt-8"><button className="btn" aria-label="Previous review" onClick={()=>go(-1)}><ChevronLeft/></button><button className="btn" aria-label="Next review" onClick={()=>go(1)}><ChevronRight/></button></div></div></section>
}
export function Faq(){
 const [open,set]=useState(0)
 return <section id="faq" className="wrap !max-w-3xl"><h2>Good questions.</h2>{faqs.map(([q,a],i)=><div key={q} className="border-b-2 border-forest/20">
  <h3><button className="w-full flex justify-between gap-4 text-left py-5 text-xl" aria-expanded={open===i} onClick={()=>set(open===i?-1:i)}>{q}<Plus className={`shrink-0 transition ${open===i?'rotate-45':''}`}/></button></h3>
  <AnimatePresence initial={false}>{open===i&&<motion.div initial={{height:0}} animate={{height:'auto'}} exit={{height:0}} className="overflow-hidden"><p className="pb-5">{a}</p></motion.div>}</AnimatePresence></div>)}</section>
}
