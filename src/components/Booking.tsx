import { FormEvent, ReactNode, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { BIZ, services, packages } from '../data'
import { API, submitBooking } from '../api'
export default function Booking({service,setService}:{service:string;setService:(s:string)=>void}){
 const [errors,setErrors]=useState<Record<string,string>>({}),[state,setState]=useState<'idle'|'loading'|'ok'|'fail'>('idle')
 const today=new Date().toLocaleDateString('en-CA')
 async function send(e:FormEvent<HTMLFormElement>){
  e.preventDefault();const form=e.currentTarget,d=Object.fromEntries(new FormData(form)) as Record<string,string>,er:Record<string,string>={}
  for(const k of ['name','phone','email','pet','type','breed','size','service','date','time']) if(!d[k]?.trim()) er[k]='Please fill this in.'
  if(d.phone&&!/^\+?[\d\s-]{7,16}$/.test(d.phone)) er.phone='Enter a valid phone number.'
  if(d.email&&!/^\S+@\S+\.\S+$/.test(d.email)) er.email='Enter a valid email.'
  if(d.date&&d.date<today) er.date='Choose today or later.'
  setErrors(er);if(Object.keys(er).length){setState('idle');(form.elements.namedItem(Object.keys(er)[0]) as HTMLElement).focus();return}
  setState('loading');try{await submitBooking(d);setState('ok');form.reset();setService('')}catch{setState('fail')}
 }
 const F=(name:string,label:string,el:ReactNode,wide=false)=><label className={`grid gap-1 font-medium ${wide?'sm:col-span-2':''}`}>{label}{el}{errors[name]&&<span role="alert" className="text-red-700 text-sm">{errors[name]}</span>}</label>
 const input=(name:string,label:string,type='text')=>F(name,label,<input name={name} type={type} min={type==='date'?today:undefined} className="field" aria-invalid={!!errors[name]}/>)
 const select=(name:string,label:string,opts:string[],extra={})=>F(name,label,<select name={name} className="field" aria-invalid={!!errors[name]} {...extra}><option value="">Choose one</option>{opts.map(o=><option key={o}>{o}</option>)}</select>)
 return <section id="book" className="bg-butter"><div className="wrap grid lg:grid-cols-[1fr_2fr] gap-10">
  <div><h2>Book a visit.</h2><p className="mb-6">Tell us about your pet and pick a time that suits you.</p>
   <a className="btn" target="_blank" rel="noreferrer" href={`https://wa.me/${BIZ.whatsapp}?text=${encodeURIComponent('Hi! I want to book grooming for my pet.')}`}><MessageCircle/>Book on WhatsApp</a>
   {!API&&<p className="mt-6 border-2 border-forest rounded-2xl p-4">Demo mode: this form does not send or save your booking. Use WhatsApp for a real request.</p>}</div>
  <form noValidate onSubmit={send} className="bg-cream rounded-[2.5rem] p-6 md:p-10 grid sm:grid-cols-2 gap-4">
   {input('name','Your name')}{input('phone','Phone number','tel')}{input('email','Email address','email')}{input('pet','Pet name')}
   {select('type','Pet type',['Dog','Cat','Other'])}{input('breed','Breed (or “mixed”)')}{select('size','Pet size',['Small','Medium','Large','Extra large'])}
   {select('service','Grooming service',[...services.map(s=>s[0]),...packages.map(p=>p.name)],{value:service,onChange:(e:{target:{value:string}})=>setService(e.target.value)})}
   {input('date','Preferred date','date')}{select('time','Preferred time',['09:00','11:00','13:00','15:00','17:00'])}
   {F('notes','Additional notes (optional)',<textarea name="notes" rows={3} className="field"/>,true)}
   <button disabled={state==='loading'} className="btn justify-center sm:col-span-2">{state==='loading'?'Sending…':'Request appointment'}</button>
   <p role="status" className="sm:col-span-2 font-bold">{Object.keys(errors).length>0?'Check the highlighted fields.':state==='ok'?(API?'Request sent. We will confirm your time.':'Demo complete. No booking was sent.'):state==='fail'?'Your request did not send. Try again or use WhatsApp.':''}</p>
  </form></div></section>
}
