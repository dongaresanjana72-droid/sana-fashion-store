import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../store'
import { inr } from '../data'
import { Lines, Summary } from '../components/ui'
const Empty = () => <div className="empty"><h1>Your cart is empty</h1><Link className="btn" to="/shop">Continue shopping</Link></div>
export function Cart() {
  const { items } = useStore()
  if (!items.length) return <Empty/>
  return <section><h1>Shopping cart</h1><div className="split"><div><Lines/><Link className="text" to="/shop">Continue shopping</Link></div>
    <Summary><Link className="btn full" to="/checkout">Proceed to checkout</Link></Summary></div></section>
}
const groups = [
 ['Customer information',[['first','First name'],['last','Last name']]],
 ['Contact information',[['email','Email','email'],['phone','10-digit mobile number','tel','[6-9][0-9]{9}']]],
 ['Shipping address',[['address','House, street and area'],['city','City'],['state','State'],['pin','PIN code','text','[1-9][0-9]{5}']]]]
export function Checkout() {
  const { items,totals,user,setOrders,setCart,setCoupon } = useStore(); const nav = useNavigate()
  const [pay,setPay] = useState('Cash on Delivery'), [busy,setBusy] = useState(false)
  if (!items.length) return <Empty/>
  const place = e => { e.preventDefault(); setBusy(true)
    const d = Object.fromEntries(new FormData(e.target))
    const order = { id:'SANA-'+Date.now().toString(36).toUpperCase(), date:new Date().toLocaleDateString('en-IN'), pay, ...totals,
      name:`${d.first} ${d.last}`, to:`${d.address}, ${d.city}, ${d.state} ${d.pin}`, items:items.map(i=>`${i.p.name} (${i.color}, ${i.size}) × ${i.qty}`) }
    setTimeout(()=>{ setOrders(o=>[order,...o]); nav('/order/'+order.id,{replace:true}); setCart([]); setCoupon('') },1200) }
  return <section><h1>Checkout</h1><form className="split" onSubmit={place}><div>
    {groups.map(([title,fields])=><fieldset key={title}><legend>{title}</legend>{fields.map(([n,l,type='text',pattern])=>
      <label key={n}>{l}<input name={n} type={type} pattern={pattern} required defaultValue={n==='email'?user?.email:n==='first'?user?.name:''}/></label>)}</fieldset>)}
    <fieldset><legend>Payment method</legend>{['Cash on Delivery','UPI','Card'].map(m=><label className="radio" key={m}><input type="radio" checked={pay===m} onChange={()=>setPay(m)}/>{m}</label>)}
      {pay!=='Cash on Delivery' && <p>{pay} payment is simulated. No payment details are collected.</p>}</fieldset>
  </div><Summary>{items.map(i=><p key={i.key}>{i.p.name} × {i.qty}</p>)}<button type="submit" className="btn full" disabled={busy}>{busy?'Placing order…':`Place order, ${inr(totals.total)}`}</button></Summary></form></section>
}
export function Confirmation() {
  const { id } = useParams(); const { orders } = useStore(); const o = orders.find(x=>x.id===id)
  if (!o) return <div className="empty">Order not found. <Link className="btn" to="/shop">Shop all</Link></div>
  return <div className="empty"><div className="tick">✓</div><h1>Order placed</h1><p>Order ID <b>{o.id}</b></p><p>{inr(o.total)} by {o.pay}<br/>Delivering to {o.name}, {o.to}</p>
    <div className="row"><Link className="btn" to="/shop">Continue shopping</Link><Link className="btn ghost" to="/profile">View orders</Link></div></div>
}
