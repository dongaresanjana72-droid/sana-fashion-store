import { Link } from 'react-router-dom'
import { PRODUCTS, CATS, img } from '../data'
import { Grid, Img, Reveal } from '../components/ui'
import { useStore } from '../store'
const Section = ({ title, to, list }) => <Reveal><section><div className="row between"><h2>{title}</h2><Link className="text" to={to}>View all</Link></div><Grid list={list}/></section></Reveal>
export default function Home() {
  const { toast } = useStore()
  const top = f => [...PRODUCTS].sort(f).slice(0,4)
  return <>
    <div className="hero" style={{backgroundImage:`url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=80)`}}>
      <div><h1>Fashion, redefined.</h1><p>The winter edit: fluid satin, sharp tailoring and everyday pieces made to last.</p>
      <div className="row"><Link className="btn light" to="/shop">Shop now</Link><Link className="btn outline" to="/shop?sort=new">Explore collection</Link></div></div>
    </div>
    <Section title="New arrivals" to="/shop?sort=new" list={top((a,b)=>b.added-a.added)}/>
    <Reveal><section><h2>Shop by category</h2><div className="cats">{CATS.map(([c,n,id])=><Link key={c} to={`/shop?c=${c}`}><Img src={img(id,600)} alt={n}/><span>{n}</span></Link>)}</div></section></Reveal>
    <Section title="Trending now" to="/shop?sort=popular" list={top((a,b)=>b.off-a.off)}/>
    <Reveal><div className="promo"><h2>Season’s end: an extra 10% off</h2><p>Use code SANA10 at checkout.</p><Link className="btn light" to="/shop">Shop the offer</Link></div></Reveal>
    <Section title="Best sellers" to="/shop?sort=popular" list={top((a,b)=>b.reviews-a.reviews)}/>
    <Reveal><section><h2>What our customers say</h2><div className="quotes">{[
      ['The satin dress drapes beautifully. I wore it to a wedding and got compliments all evening.','Ananya, Pune'],
      ['Shirts fit true to size and still look crisp after many washes.','Rohan, Bengaluru'],
      ['Elegant packaging and quick delivery. The satchel feels far more expensive than it was.','Ishita, Delhi']
    ].map(([t,n])=><blockquote key={n}><p>{t}</p><cite>{n}</cite></blockquote>)}</div></section></Reveal>
    <Reveal><section className="news"><h2>Letters from Sana</h2><p>New collections and private offers in your inbox.</p>
      <form className="row" onSubmit={e=>{e.preventDefault();e.target.reset();toast('Subscribed (demo)')}}><input type="email" required placeholder="Email address"/><button className="btn">Subscribe</button></form></section></Reveal>
  </>
}
