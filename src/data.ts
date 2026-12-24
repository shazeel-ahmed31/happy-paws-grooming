// Edit business details, prices and photos here.
export const BIZ = { name:'Happy Paws', since:2015, phone:'+92 300 0000000', whatsapp:'923000000000', email:'hello@example.com', address:'Your street address, your city', hours:'Mon–Sat 9am–7pm, Sunday closed' }
export const img = (id:string,w=800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`
export const P = { hero:'1587300003388-59208cc962cb', bath:'1516734212186-a967f81ad0d7', pair:'1548199973-03cce0bbc87b', frenchie:'1583511655857-d19b40a7a54e', cat:'1514888286974-6c03e2ca1dba', pup:'1537151608828-ea2b11777ee8', beagle:'1543466835-00a7907e9de1', owner:'1601758228041-f3b2795255f1', yellow:'1583337130417-3346a1be7dee' }
export const services = [
 ['Full Grooming','Bath, haircut, styling, brushing and finishing.',3500,P.bath],
 ['Bath & Blow Dry','Deep-clean shampoo, conditioner and a fluffy dry.',1800,P.yellow],
 ['Hair Trimming','Breed-specific cuts and styling.',2000,P.frenchie],
 ['Nail Trimming','Safe clipping and paw care.',500,P.beagle],
 ['Ear Cleaning','Gentle cleaning for healthy ears.',500,P.pup],
 ['De-shedding Treatment','Lifts loose hair and undercoat.',2500,P.pair],
 ['Puppy Grooming','A calm, slow first visit for little ones.',1500,P.pup],
 ['Spa & Wellness','Conditioning mask, paw balm and massage.',4000,P.cat],
] as const
export const packages = [
 {name:'Basic Paw Care',price:2000,items:['Bath and blow dry','Nail trim','Ear cleaning']},
 {name:'Complete Grooming',price:4000,items:['Everything in Basic','Haircut and styling','Brushing and finishing'],best:true},
 {name:'Premium Pet Spa',price:6500,items:['Everything in Complete','De-shedding treatment','Spa mask and paw balm']},
]
// Placeholder reviews: replace with real customer feedback before launch.
export const reviews = [
 {who:'Ayesha K.',pet:'Bruno',photo:P.hero,text:'Bruno usually hides at bath time. Here he walked in wagging.'},
 {who:'Hamza R.',pet:'Mishi',photo:P.cat,text:'They were patient with my nervous cat and explained every step.'},
 {who:'Sara M.',pet:'Coco',photo:P.frenchie,text:'Neat trim, clean ears, and a very happy dog on the way home.'},
]
export const faqs = [
 ['How often should I groom my pet?','Every 4–8 weeks suits most pets. Long or curly coats need it more often.'],
 ['Do you accept walk-in appointments?','When there is a free slot, yes. Booking ahead guarantees your time.'],
 ['What should I bring?','Vaccination records, a leash or carrier, and notes on any health concerns.'],
 ['Do you groom both dogs and cats?','Yes, both. Ask us first about other pets.'],
 ['How long does a session take?','Usually 1–3 hours, depending on size and coat.'],
 ['Can I stay during grooming?','You can stay in the waiting area. Many pets settle better when their owner is out of sight.'],
]
