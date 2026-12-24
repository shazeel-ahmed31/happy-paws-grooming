import { motion } from 'framer-motion'
import { PawPrint } from 'lucide-react'
import Photo from './Photo'
import { BIZ, P } from '../data'
export default function Hero(){
 return <section id="home" className="max-w-6xl mx-auto px-5 pt-8 pb-20 grid md:grid-cols-[1.15fr_1fr] gap-10 items-center">
  <div>
   <h1 className="text-5xl sm:text-7xl lg:text-8xl leading-[.95]">{'Good Hair Days Start With Happy Paws.'.split(' ').map((w,i)=><motion.span key={i} className="inline-block mr-[.22em]" initial={{opacity:0,y:40,rotate:4}} animate={{opacity:1,y:0,rotate:0}} transition={{delay:i*.08}}>{w}</motion.span>)}</h1>
   <p className="my-7 text-lg max-w-md">Gentle baths, sharp trims and patient hands for dogs and cats who deserve to feel their best.</p>
   <div className="flex flex-wrap gap-3"><a href="#book" className="btn">Book an Appointment</a><a href="#services" className="btn !bg-butter !text-forest">Explore Our Services</a></div>
   <p className="mt-8 font-bold">Making tails wag since {BIZ.since}</p>
  </div>
  <div className="relative">
   <motion.div initial={{clipPath:'inset(100% 0 0 0)'}} animate={{clipPath:'inset(0% 0 0 0)'}} transition={{duration:1,ease:'easeOut'}}>
    <Photo id={P.hero} alt="Golden dog with a glossy, freshly groomed coat" eager w={1000} className="w-full aspect-[4/5] rounded-t-full rounded-b-[3rem]"/></motion.div>
   <motion.span animate={{y:[0,-12,0]}} transition={{repeat:Infinity,duration:4}} className="absolute left-0 md:-left-8 bottom-16 bg-peach rounded-full px-5 py-3 font-bold -rotate-6">Fresh, fluffy, proud</motion.span>
   <motion.span aria-hidden animate={{rotate:[-10,15,-10]}} transition={{repeat:Infinity,duration:6}} className="absolute -top-2 right-2 bg-butter rounded-full p-5"><PawPrint size={36}/></motion.span>
  </div>
 </section>
}
