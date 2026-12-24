import { img } from '../data'
export default function Photo({id,alt,className='',w=800,eager=false}:{id:string;alt:string;className?:string;w?:number;eager?:boolean}){
 return <img src={img(id,w)} alt={alt} loading={eager?'eager':'lazy'} className={`object-cover bg-sage ${className}`}
  onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23AFC3A1'/><text x='50' y='62' font-size='36' text-anchor='middle'>🐾</text></svg>"}}/>
}
