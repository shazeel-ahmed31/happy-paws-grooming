import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { Award, Heart, Sparkles, ShieldCheck, UserRound, Smile } from 'lucide-react'
import Photo from './Photo'
import { BIZ, P } from '../data'
function Count({to,suffix}:{to:number;suffix:string}){
 const ref=useRef<HTMLSpanElement>(null),seen=useInView(ref,{once:true}),still=useReducedMotion(),[v,set]=useState(0)
 useEffect(()=>{if(!seen)return; if(still){set(to);return} const a=animate(0,to,{duration:1.6,onUpdate:n=>set(Math.round(n))});return()=>a.stop()},[seen,to,still])
 return <span ref={ref}>{v.toLocaleString()}{suffix}</span>
}
const why=[[Award,'Experienced groomers','Trained to handle every coat and temperament.'],[Heart,'Pet-friendly space','Calm rooms, soft towels and water breaks.'],[Sparkles,'Premium products','Gentle, pet-safe shampoos and conditioners.'],[ShieldCheck,'Hygiene and safety','Tools disinfected between every guest.'],[UserRound,'Personalised care','We note your pet’s skin, coat and quirks.'],[Smile,'Stress-free visits','No rushing. We pause when your pet needs it.']] as const
export default function About(){
 return <><section id="about" className="wrap grid md:grid-cols-2 gap-12 items-center">
  <Photo id={P.owner} alt="Pet owner sharing a happy moment with a dog" className="w-full h-[32rem] rounded-[45%_55%_40%_60%/55%_40%_60%_45%]"/>
  <div><h2>More Than Grooming. It’s Care.</h2><p className="text-lg mb-4">{BIZ.name} began with a simple idea: a wash and trim should never be the scariest part of a pet’s month.</p><p>Our mission is clean, comfortable pets and relaxed owners. We go slowly, explain what we find and never force a nervous animal.</p>
  <dl className="grid grid-cols-2 gap-6 mt-10">{([[5000,'+','Happy pets'],[new Date().getFullYear()-BIZ.since,'','Years of experience'],[6,'','Professional groomers'],[98,'%','Customer satisfaction']] as const).map(([n,s,l])=><div key={l}><dd className="font-display text-5xl font-extrabold"><Count to={n} suffix={s}/></dd><dt>{l}</dt></div>)}</dl></div></section>
 <section className="bg-sage"><div className="wrap"><h2>Why pets come back.</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">{why.map(([I,t,d])=><div key={t} className="flex gap-4 border-t-2 border-forest pt-5 group"><I className="shrink-0 transition group-hover:rotate-12" size={32}/><div><h3 className="text-xl">{t}</h3><p>{d}</p></div></div>)}</div></div></section></>
}
