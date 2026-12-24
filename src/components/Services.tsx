import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import Photo from './Photo'
import { services } from '../data'
export default function Services({pick}:{pick:(s:string)=>void}){
 const tones=['bg-butter','bg-peach','bg-white','bg-sage']
 return <section id="services" className="wrap"><h2>Pick your pet’s<br/>good day.</h2>
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{services.map(([n,d,price,p],i)=>{const big=i===0||i===7
   return <motion.article key={n} whileHover={{y:-8,rotate:i%2?1:-1}} className={`group p-3 rounded-[2rem] flex flex-col ${tones[i%4]} ${big?'sm:col-span-2':''}`}>
    <div className={`overflow-hidden ${i%3===1?'rounded-t-full':'rounded-3xl'}`}><Photo id={p} alt={n} className={`w-full ${big?'h-64':'h-48'} transition duration-500 group-hover:scale-110`}/></div>
    <div className="p-3 flex-1 flex flex-col"><h3 className="text-2xl">{n}</h3><p className="my-2">{d}</p><p className="font-bold mt-auto">From Rs {price.toLocaleString()}</p>
    <button onClick={()=>pick(n)} className="mt-3 flex items-center gap-2 font-bold underline underline-offset-4">Book This Service <ArrowRight size={18} className="transition group-hover:translate-x-2"/></button></div>
   </motion.article>})}</div></section>
}
