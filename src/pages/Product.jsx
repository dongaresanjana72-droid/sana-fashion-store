import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { PRODUCTS, img } from '../data'
import { Img, Options, Price, Stars, Heart, Grid } from '../components/ui'
function View({ p }) {
  const nav = useNavigate(); const [i,setI] = useState(0)
  const views = [undefined,[.3,1.6],[.55,2],[.75,1.7]]
  const related = PRODUCTS.filter(x=>x.id!==p.id).sort((a,b)=>(b.type===p.type)-(a.type===p.type)||(b.gender===p.gender)-(a.gender===p.gender)).slice(0,4)
  return <><section className="pdp">
    <div><Img key={i} className="main" src={img(p.photo,1000,views[i])} alt={p.name}/>
      <div className="thumbs">{views.map((v,n)=><button key={n} aria-label={`Image ${n+1}`} className={n===i?'on':''} onClick={()=>setI(n)}><Img src={img(p.photo,200,v)} alt=""/></button>)}</div></div>
    <div><small>{p.brand}</small><h1>{p.name}</h1><Stars r={p.rating} n={p.reviews}/><Price p={p}/>
      <p>A refined {p.name.toLowerCase()} from {p.brand}, cut for comfort and finished with careful stitching. Easy to dress up or down. Follow the care label and wash with similar colours.</p>
      <Options p={p} onDone={a=>a&&nav('/checkout')}/><p><Heart id={p.id}/> Save to wishlist</p></div>
  </section>
  <section><h2>Customer reviews</h2><div className="quotes">{[['Priya',5,'Lovely finish and true to the photos.'],['Kabir',4,'Good quality. Delivery took four days.'],['Sara',5,'Fits perfectly. I would buy it again.']].map(([n,r,t])=><blockquote key={n}><Stars r={r}/><p>{t}</p><cite>{n}</cite></blockquote>)}</div></section>
  <section><h2>You may also like</h2><Grid list={related}/></section></>
}
export default function Product() {
  const p = PRODUCTS.find(x=>x.id===+useParams().id)
  return p ? <View key={p.id} p={p}/> : <div className="empty">Product not found. <Link className="btn" to="/shop">Shop all</Link></div>
}
