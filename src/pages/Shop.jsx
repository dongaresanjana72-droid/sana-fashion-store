import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PRODUCTS, CATS, SIZES, COLORS, inCat, inr } from '../data'
import { Grid } from '../components/ui'
const blank = { max:9000, size:'', color:'', brand:'', rating:0 }
const sorts = { popular:(a,b)=>b.reviews-a.reviews, new:(a,b)=>b.added-a.added, low:(a,b)=>a.price-b.price, high:(a,b)=>b.price-a.price }
export default function Shop() {
  const [sp,setSp] = useSearchParams()
  const c = sp.get('c')||'', q = sp.get('q')||'', sort = sp.get('sort')||'popular'
  const [f,setF] = useState(blank), [limit,setLimit] = useState(8), [open,setOpen] = useState(false)
  useEffect(()=>setLimit(8),[c,q,sort,f])
  const param = (k,v) => { const n=new URLSearchParams(sp); v?n.set(k,v):n.delete(k); setSp(n,{replace:true}) }
  const list = PRODUCTS.filter(p => inCat(p,c) && p.name.toLowerCase().includes(q.toLowerCase()) && p.price<=f.max &&
    (!f.size||p.sizes.includes(f.size)) && (!f.color||p.colors.includes(f.color)) && (!f.brand||p.brand===f.brand) && p.rating>=f.rating).sort(sorts[sort]||sorts.popular)
  const Select = (label,value,on,opts) => <label>{label}<select value={value} onChange={e=>on(e.target.value)}>{opts.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label>
  const set = k => v => setF({...f,[k]:v})
  const any = a => [['','All'],...a.map(x=>[x,x])]
  return <section>
    <h1>{CATS.find(x=>x[0]===c)?.[1] || 'The collection'}</h1>
    <div className="row between"><span>{list.length} products</span><button className="btn ghost filterbtn" onClick={()=>setOpen(!open)}>Filters</button>
      {Select('Sort by',sort,v=>param('sort',v),[['popular','Popularity'],['new','Newest'],['low','Price: low to high'],['high','Price: high to low']])}</div>
    <div className="shop">
      <aside className={`filters ${open?'open':''}`}>
        <label>Search<input value={q} placeholder="Product name" onChange={e=>param('q',e.target.value)}/></label>
        {Select('Category',c,v=>param('c',v),[['','All'],...CATS.map(x=>[x[0],x[1]])])}
        <label>Up to {inr(f.max)}<input type="range" min="500" max="9000" step="100" value={f.max} onChange={e=>set('max')(+e.target.value)}/></label>
        {Select('Size',f.size,set('size'),any(SIZES))}
        {Select('Colour',f.color,set('color'),any(Object.keys(COLORS)))}
        {Select('Brand',f.brand,set('brand'),any([...new Set(PRODUCTS.map(p=>p.brand))]))}
        {Select('Rating',f.rating,v=>set('rating')(+v),[[0,'All'],[4,'4★ and up'],[4.5,'4.5★ and up'],[4.8,'4.8★ and up']])}
        <button className="text" onClick={()=>{setF(blank);setSp({})}}>Clear filters</button>
      </aside>
      <div>{list.length ? <Grid list={list.slice(0,limit)}/> : <div className="empty">No products match. Try clearing a filter.</div>}
        {limit<list.length && <button className="btn ghost more" onClick={()=>setLimit(limit+8)}>Load more</button>}</div>
    </div>
  </section>
}
