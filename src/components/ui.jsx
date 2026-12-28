import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore, COUPONS } from '../store'
import { img, inr, COLORS } from '../data'
const fallback = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='910'%3E%3Crect width='100%25' height='100%25' fill='%23d8c9b4'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' font-family='serif' font-size='70' fill='%23111'%3ESana%3C/text%3E%3C/svg%3E"
export function Img({ src, className='', alt }) {
  const [on,setOn] = useState(false)
  return <img src={src} alt={alt} loading="lazy" className={`img ${on?'on':''} ${className}`} onLoad={()=>setOn(true)} onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src=fallback}}/>
}
export function Reveal({ children }) {
  const ref = useRef(); const [on,setOn] = useState(false)
  useEffect(() => { const o = new IntersectionObserver(([e])=>{ if(e.isIntersecting){setOn(true);o.disconnect()} }); o.observe(ref.current); return ()=>o.disconnect() },[])
  return <div ref={ref} className={`reveal ${on?'in':''}`}>{children}</div>
}
export const Stars = ({ r, n }) => <span className="stars">★ {r.toFixed(1)}{n!=null && <small> ({n} reviews)</small>}</span>
export const Price = ({ p }) => <p className="price"><b>{inr(p.price)}</b> <s>{inr(p.mrp)}</s> <em>{p.off}% off</em></p>
export const Heart = ({ id }) => { const { wish,toggleWish } = useStore(); const on = wish.includes(id)
  return <button className={`heart ${on?'on':''}`} aria-label="Toggle wishlist" aria-pressed={on} onClick={()=>toggleWish(id)}>{on?'♥':'♡'}</button> }
export function Card({ p }) {
  const { add,setQuick } = useStore()
  return <article className="card">
    <div className="shot">
      <Link to={`/product/${p.id}`}><Img src={img(p.photo)} alt={p.name}/><Img src={img(p.photo,700,[.4,1.7])} alt="" className="alt"/></Link>
      <Heart id={p.id}/>
      <button className="quick" onClick={()=>setQuick(p)}>Quick view</button>
    </div>
    <small>{p.brand}</small>
    <Link to={`/product/${p.id}`}><h3>{p.name}</h3></Link>
    <Stars r={p.rating} n={p.reviews}/><Price p={p}/>
    <button className="btn ghost full" disabled={!p.stock} onClick={()=>add(p)}>{p.stock?'Add to cart':'Out of stock'}</button>
  </article>
}
export const Grid = ({ list }) => <div className="grid">{list.map(p=><Card key={p.id} p={p}/>)}</div>
export function Options({ p, onDone }) {
  const { add } = useStore()
  const [size,setSize] = useState(p.sizes.includes('M')?'M':p.sizes[0]), [color,setColor] = useState(p.colors[0]), [qty,setQty] = useState(1)
  const buy = () => add(p,size,color,qty)
  return <>
    <p>Colour: {color}</p><div className="chips">{p.colors.map(c=><button key={c} aria-label={c} className={`dot ${c===color?'on':''}`} style={{background:COLORS[c]}} onClick={()=>setColor(c)}/>)}</div>
    <p>Size</p><div className="chips">{p.sizes.map(s=><button key={s} className={s===size?'on':''} onClick={()=>setSize(s)}>{s}</button>)}</div>
    <p className={p.stock<8?'low':''}>{p.stock ? (p.stock<8?`Only ${p.stock} left`:'In stock') : 'Out of stock'}</p>
    <div className="qty"><button aria-label="Decrease" onClick={()=>setQty(Math.max(1,qty-1))}>−</button><span>{qty}</span><button aria-label="Increase" onClick={()=>setQty(Math.min(p.stock||1,qty+1))}>+</button></div>
    <div className="row"><button className="btn" disabled={!p.stock} onClick={()=>{buy();onDone?.()}}>Add to cart</button>
    <button className="btn ghost" disabled={!p.stock} onClick={()=>{buy();onDone?.('buy')}}>Buy now</button></div>
  </>
}
export function Lines() {
  const { items,setQty,remove } = useStore()
  return items.map(({key,p,size,color,qty})=><div className="line" key={key}>
    <Img src={img(p.photo,200)} alt={p.name}/>
    <div><Link to={`/product/${p.id}`}>{p.name}</Link><small>{color}, {size}</small>
      <div className="qty"><button aria-label="Decrease" onClick={()=>setQty(key,qty-1)}>−</button><span>{qty}</span><button aria-label="Increase" onClick={()=>setQty(key,qty+1)}>+</button></div>
      <button className="text" onClick={()=>remove(key)}>Remove</button></div>
    <b>{inr(p.price*qty)}</b>
  </div>)
}
export function Summary({ children }) {
  const { totals:t, coupon,setCoupon,toast } = useStore(); const [code,setCode] = useState('')
  const apply = () => { const c=code.trim().toUpperCase(), r=COUPONS[c]
    if(!r) return toast('That code is not valid'); if(t.subtotal<r.min) return toast(`Add ${inr(r.min-t.subtotal)} more to use ${c}`)
    setCoupon(c); toast(`${c} applied`) }
  return <aside className="summary"><h2>Order summary</h2>
    <div className="row"><input placeholder="Coupon code" value={code} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();apply()}}} onChange={e=>setCode(e.target.value)}/><button type="button" className="btn ghost" onClick={apply}>Apply</button></div>
    {coupon ? <p>{coupon}: {t.discount?COUPONS[coupon]?.text:'minimum not met'} <button type="button" className="text" onClick={()=>setCoupon('')}>Remove</button></p> : <small>Try SANA10 or FESTIVE500</small>}
    <dl><dt>Subtotal</dt><dd>{inr(t.subtotal)}</dd><dt>Discount</dt><dd>−{inr(t.discount)}</dd><dt>Shipping</dt><dd>{t.shipping?inr(t.shipping):'Free'}</dd><dt className="big">Total</dt><dd className="big">{inr(t.total)}</dd></dl>
    {children}</aside>
}
