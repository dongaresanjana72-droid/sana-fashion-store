import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { PRODUCTS, inr } from '../data'
import { Grid } from '../components/ui'
export function Login() {
  const [signup,setSignup] = useState(false); const { setUser,toast } = useStore(); const nav = useNavigate()
  const submit = e => { e.preventDefault(); const d=new FormData(e.target), email=d.get('email')
    setUser({ email, name:d.get('name')||email.split('@')[0] }); toast('Welcome to Sana'); nav('/profile') }
  return <form className="auth" onSubmit={submit}><h1>{signup?'Create account':'Log in'}</h1>
    {signup && <label>Name<input name="name" required/></label>}
    <label>Email<input name="email" type="email" required/></label>
    <label>Password<input type="password" minLength="6" required/></label>
    <button className="btn full">{signup?'Sign up':'Log in'}</button>
    <button type="button" className="text" onClick={()=>setSignup(!signup)}>{signup?'I already have an account':'Create a new account'}</button>
    <small>Demo sign-in: your password is not checked or stored.</small></form>
}
export function Profile() {
  const { user,setUser,orders,wish } = useStore()
  if (!user) return <Navigate to="/login" replace/>
  return <section><div className="row between"><h1>Hello, {user.name}</h1><button className="btn ghost" onClick={()=>setUser(null)}>Log out</button></div>
    <p>{user.email}. <Link className="text" to="/wishlist">{wish.length} saved items</Link></p><h2>Order history</h2>
    {!orders.length && <p>No orders yet. <Link className="text" to="/shop">Start shopping</Link></p>}
    {orders.map(o=><div className="order" key={o.id}><div className="row between"><Link to={`/order/${o.id}`}><b>{o.id}</b></Link><span>{o.date}</span><b>{inr(o.total)}</b></div><p>{o.items.join('; ')}</p><small>Confirmed, {o.pay}</small></div>)}
  </section>
}
export function Wishlist() {
  const { wish } = useStore(); const list = PRODUCTS.filter(p=>wish.includes(p.id))
  return <section><h1>Wishlist</h1>{list.length?<Grid list={list}/>:<div className="empty">Tap the heart on any product to save it here.<Link className="btn" to="/shop">Shop all</Link></div>}</section>
}
