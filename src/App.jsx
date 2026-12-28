import { useEffect, useState } from 'react'
import { Routes, Route, Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from './store'
import { CATS, img, inr } from './data'
import { Img, Lines, Options, Price, Stars } from './components/ui'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import { Cart, Checkout, Confirmation } from './pages/Checkout'
import { Login, Profile, Wishlist } from './pages/Account'

export default function App() {
  const { items,wish,drawer,setDrawer,quick,setQuick,totals,user } = useStore()
  const loc = useLocation(), nav = useNavigate()
  const [menu,setMenu] = useState(false), [q,setQ] = useState(''), [loading,setLoading] = useState(true)
  useEffect(()=>{ const t=setTimeout(()=>setLoading(false),900); return ()=>clearTimeout(t) },[])
  useEffect(()=>{ window.scrollTo(0,0); setMenu(false); setDrawer(false); setQuick(null) },[loc.pathname,loc.search])
  useEffect(()=>{ const f=e=>{ if(e.key==='Escape'){setDrawer(false);setQuick(null)} }; addEventListener('keydown',f); return ()=>removeEventListener('keydown',f) },[])
  const count = items.reduce((s,i)=>s+i.qty,0)
  return <>
    {loading && <div className="loader">Sana</div>}
    <header>
      <button className="burger" aria-label="Menu" onClick={()=>setMenu(!menu)}>☰</button>
      <Link to="/" className="logo">Sana<small>Fashion Redefined</small></Link>
      <nav className={menu?'open':''}><NavLink to="/shop" end>Shop all</NavLink>{CATS.map(([c,n])=><Link key={c} to={`/shop?c=${c}`}>{n}</Link>)}</nav>
      <div className="tools">
        <form onSubmit={e=>{e.preventDefault();nav(`/shop?q=${encodeURIComponent(q)}`)}}><input aria-label="Search products" placeholder="Search" value={q} onChange={e=>setQ(e.target.value)}/></form>
        <Link to={user?'/profile':'/login'}>{user?'Account':'Log in'}</Link>
        <Link to="/wishlist">♡ {wish.length}</Link>
        <button onClick={()=>setDrawer(true)}>Cart <b key={count} className="badge">{count}</b></button>
      </div>
    </header>
    <main key={loc.pathname} className="page">
      <Routes>
        <Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/>
        <Route path="/product/:id" element={<Product/>}/><Route path="/cart" element={<Cart/>}/>
        <Route path="/checkout" element={<Checkout/>}/><Route path="/order/:id" element={<Confirmation/>}/>
        <Route path="/login" element={<Login/>}/><Route path="/profile" element={<Profile/>}/>
        <Route path="/wishlist" element={<Wishlist/>}/>
        <Route path="*" element={<div className="empty"><h1>Page not found</h1><Link className="btn" to="/">Go home</Link></div>}/>
      </Routes>
    </main>
    <footer>
      <div><span className="logo">Sana</span><p>Considered clothing for every day and every occasion.</p></div>
      <div><h4>Shop</h4>{CATS.slice(0,4).map(([c,n])=><Link key={c} to={`/shop?c=${c}`}>{n}</Link>)}</div>
      <div><h4>Your account</h4><Link to="/profile">Orders and profile</Link><Link to="/wishlist">Wishlist</Link><Link to="/cart">Cart</Link></div>
      <div><h4>Follow us</h4>{['Instagram','Facebook','Pinterest','YouTube'].map(s=><a key={s} href={`https://www.${s.toLowerCase()}.com`} target="_blank" rel="noreferrer">{s}</a>)}</div>
      <p className="copy">© 2026 Sana. Demo store: no real payments are taken.</p>
    </footer>
    <div className={`shade ${drawer||quick?'on':''}`} onClick={()=>{setDrawer(false);setQuick(null)}}/>
    <div className={`drawer ${drawer?'on':''}`} inert={drawer?undefined:''}>
      <div className="row between"><h2>Your cart</h2><button className="text" onClick={()=>setDrawer(false)}>Close</button></div>
      <div className="scroll">{items.length?<Lines/>:<p>Your cart is empty. Add something you love.</p>}</div>
      <p className="row between"><span>Subtotal</span><b>{inr(totals.subtotal)}</b></p>
      <Link className="btn full" to={items.length?'/cart':'/shop'}>{items.length?'View cart':'Shop now'}</Link>
    </div>
    {quick && <div className="modal" role="dialog" aria-label={quick.name}>
      <button className="close" aria-label="Close" onClick={()=>setQuick(null)}>×</button>
      <Img src={img(quick.photo)} alt={quick.name}/>
      <div><h2>{quick.name}</h2><Stars r={quick.rating} n={quick.reviews}/><Price p={quick}/>
        <Options key={quick.id} p={quick} onDone={a=>{setQuick(null); if(a) nav('/checkout')}}/>
        <Link className="text" to={`/product/${quick.id}`}>View full details</Link></div>
    </div>}
  </>
}
