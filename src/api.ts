export type Booking = Record<string,string>
// Set VITE_BOOKING_API_URL to send bookings to a real backend. Without it, demo mode.
export const API = import.meta.env.VITE_BOOKING_API_URL as string | undefined
export async function submitBooking(data:Booking){
 if(!API){await new Promise(r=>setTimeout(r,1200));return}
 const res=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 if(!res.ok) throw new Error('Request failed')
}
