import { useState } from 'react'
import { Facebook, Instagram, Youtube, MapPin } from 'lucide-react'
import { BIZ } from '../data'
export default function Footer(){
 const [done,set]=useState(false)
 return <footer id="contact" className="bg-forest text-cream rounded-t-[3rem]"><div className="wrap grid md:grid-cols-3 gap-10">
  <div><h2>Come say woof.</h2><address className="not-italic space-y-2"><p>{BIZ.address}</p><p><a href={`tel:${BIZ.phone.replace(/\s/g,'')}`}>{BIZ.phone}</a></p><p><a href={`mailto:${BIZ.email}`}>{BIZ.email}</a></p><p>{BIZ.hours}</p></address>
   <div className="flex gap-4 mt-5">{([[Facebook,'Facebook','https://facebook.com'],[Instagram,'Instagram','https://instagram.com'],[Youtube,'YouTube','https://youtube.com']] as const).map(([I,n,u])=><a key={n} href={u} aria-label={n} target="_blank" rel="noreferrer"><I/></a>)}</div></div>
  <nav aria-label="Footer" className="grid gap-2 content-start">{['home','about','services','gallery','pricing','testimonials','faq','book'].map(i=><a key={i} href={'#'+i} className="capitalize hover:underline">{i}</a>)}</nav>
  <div className="space-y-5"><div className="h-44 rounded-3xl bg-sage text-forest grid place-items-center text-center p-4"><p><MapPin className="mx-auto"/>Google Maps placeholder<br/>(see README)</p></div>
   <form onSubmit={e=>{e.preventDefault();set(true);e.currentTarget.reset()}} className="grid gap-2"><label htmlFor="news">Grooming tips by email</label><input id="news" type="email" required className="field text-forest"/><button className="btn !bg-butter !text-forest justify-center">Subscribe</button><p role="status">{done?'Demo only: your email was not saved.':''}</p></form></div>
 </div><p className="text-center pb-8">© {new Date().getFullYear()} {BIZ.name}</p></footer>
}
