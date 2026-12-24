import { useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Gallery from './components/Gallery'
import { Pricing, Testimonials, Faq } from './components/Extras'
import Booking from './components/Booking'
import Footer from './components/Footer'
export default function App(){
 const [service,setService]=useState('')
 const pick=(s:string)=>{setService(s);document.getElementById('book')?.scrollIntoView()}
 return <><Nav/><main><Hero/><Services pick={pick}/><About/><Gallery/><Pricing pick={pick}/><Testimonials/><Booking service={service} setService={setService}/><Faq/></main><Footer/></>
}
