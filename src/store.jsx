import { createContext, useContext, useEffect, useState } from 'react'
import { PRODUCTS } from './data'
const Ctx = createContext()
export const useStore = () => useContext(Ctx)
function useLocal(key, init) {
  const [v,set] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) ?? init } catch { return init } })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)) } catch {} }, [key,v])
  return [v,set]
}
export const COUPONS = { SANA10:{ calc:s=>s*.1, min:0, text:'10% off' }, FESTIVE500:{ calc:()=>500, min:2999, text:'₹500 off above ₹2,999' } }
export function StoreProvider({ children }) {
  const [cart,setCart] = useLocal('sana_cart',[])
  const [wish,setWish] = useLocal('sana_wish',[])
  const [user,setUser] = useLocal('sana_user',null)
  const [orders,setOrders] = useLocal('sana_orders',[])
  const [coupon,setCoupon] = useLocal('sana_coupon','')
  const [toasts,setToasts] = useState([])
  const [drawer,setDrawer] = useState(false)
  const [quick,setQuick] = useState(null)
  const toast = msg => { const id=Date.now()+Math.random(); setToasts(t=>[...t,{id,msg}]); setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)),2800) }
  const items = cart.map(c => ({ ...c, p: PRODUCTS.find(p=>p.id===c.id) })).filter(i=>i.p)
  const add = (p, size=p.sizes.includes('M')?'M':p.sizes[0], color=p.colors[0], qty=1) => {
    if (!p.stock) return toast('This item is out of stock')
    const key = `${p.id}-${size}-${color}`
    const total = cart.filter(c=>c.id===p.id).reduce((s,c)=>s+c.qty,0)
    const n = Math.min(qty, p.stock-total)
    if (n<=0) return toast('All available stock is already in your cart')
    setCart(c => c.some(x=>x.key===key) ? c.map(x=>x.key===key?{...x,qty:x.qty+n}:x) : [...c,{key,id:p.id,size,color,qty:n}])
    toast(`${p.name} added to cart`); return true
  }
  const setQty = (key,q) => setCart(c => c.map(x => { if(x.key!==key) return x
    const others = c.filter(y=>y.id===x.id && y.key!==key).reduce((s,y)=>s+y.qty,0)
    return {...x, qty: Math.max(1, Math.min(q, PRODUCTS.find(p=>p.id===x.id).stock-others))} }))
  const remove = key => setCart(c=>c.filter(x=>x.key!==key))
  const toggleWish = id => { toast(wish.includes(id)?'Removed from wishlist':'Saved to wishlist'); setWish(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]) }
  const subtotal = items.reduce((s,i)=>s+i.p.price*i.qty,0)
  const rule = COUPONS[coupon]
  const discount = rule && subtotal>=rule.min ? rule.calc(subtotal) : 0
  const shipping = !items.length || subtotal-discount>=1999 ? 0 : 99
  const totals = { subtotal, discount, shipping, total: subtotal-discount+shipping }
  return <Ctx.Provider value={{cart,setCart,items,add,setQty,remove,wish,toggleWish,user,setUser,orders,setOrders,coupon,setCoupon,totals,toast,drawer,setDrawer,quick,setQuick}}>
    {children}
    <div className="toasts" aria-live="polite">{toasts.map(t=><div key={t.id}>{t.msg}</div>)}</div>
  </Ctx.Provider>
}
