"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Search, ShoppingBag, MapPin, ChevronDown, Heart, Menu, X, Store, Package, Plus, CheckCircle2 } from "lucide-react";

const products = [
  {id:1,name:"Everyday leather tote",business:"Abeni Studio",category:"Fashion",price:420,place:"Accra",symbol:"👜",tone:"sand",tag:"Bestseller"},
  {id:2,name:"Ceramic coffee set",business:"Clay & Form",category:"Home",price:285,place:"Kumasi",symbol:"☕",tone:"clay"},
  {id:3,name:"Classic linen shirt",business:"Northline",category:"Fashion",price:350,place:"Accra",symbol:"👔",tone:"blue",tag:"New"},
  {id:4,name:"Shea body butter",business:"Naya Naturals",category:"Beauty",price:95,place:"Tamale",symbol:"🌿",tone:"green"},
  {id:5,name:"Handwoven market basket",business:"Woven Roots",category:"Home",price:180,place:"Bolgatanga",symbol:"🧺",tone:"woven"},
  {id:6,name:"Wireless desk lamp",business:"Goodspace",category:"Electronics",price:510,place:"Accra",symbol:"💡",tone:"lilac"}
];
const categories = ["All","Fashion","Home","Beauty","Electronics","Food"];

export default function HomePage() {
  const [category,setCategory] = useState("All");
  const [search,setSearch] = useState("");
  const [cart,setCart] = useState(0);
  const [saved,setSaved] = useState<number[]>([]);
  const [region,setRegion] = useState("Ghana");
  const [regionOpen,setRegionOpen] = useState(false);
  const [menu,setMenu] = useState(false);
  const [notice,setNotice] = useState("");
  const shown = useMemo(() => products.filter(p => (category==="All" || p.category===category) && (p.name+" "+p.business+" "+p.place).toLowerCase().includes(search.toLowerCase())),[category,search]);
  function add(name:string){setCart(n=>n+1);setNotice(name+" added to your bag");window.setTimeout(()=>setNotice(""),2200);}
  return <main>
    <div className="announcement">A better way to discover and shop local businesses <a href="#discover">Explore VENTRA <ArrowRight size={13}/></a></div>
    <header className="header">
      <a className="brand" href="#"><span className="brand-mark">v</span> VENTRA</a>
      <nav className={menu?"nav open":"nav"}><a className="active" href="#discover" onClick={()=>setMenu(false)}>Discover</a><a href="#feed" onClick={()=>setMenu(false)}>Feed</a><a href="#businesses" onClick={()=>setMenu(false)}>Businesses</a><a href="#about" onClick={()=>setMenu(false)}>About</a></nav>
      <div className="actions">
        <div className="region-wrap"><button className="region" onClick={()=>setRegionOpen(!regionOpen)}><MapPin size={15}/>{region}<ChevronDown size={14}/></button>{regionOpen&&<div className="region-menu">{["Ghana","Nigeria","Kenya","United Kingdom"].map(r=><button key={r} onClick={()=>{setRegion(r);setRegionOpen(false)}}>{r}{region===r&&<CheckCircle2 size={14}/>}</button>)}</div>}</div>
        <button className="bag" aria-label="Shopping bag"><ShoppingBag size={19}/><span>{cart}</span></button><a className="signin" href="#signin">Sign in</a><a className="button dark header-cta" href="#get-started">Get started</a>
      </div>
      <button className="mobile-menu" aria-label="Toggle menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
    </header>

    <section className="hero" id="discover"><div className="hero-copy"><div className="eyebrow"><i/> THE MARKETPLACE FOR EVERYDAY DISCOVERY</div><h1>Good things.<br/><em>Great businesses.</em></h1><p>Find products worth knowing, discover the people behind them, and support businesses you love.</p>
      <div className="searchbox"><Search size={19}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products, brands and more..." aria-label="Search products and businesses"/><button onClick={()=>document.getElementById("products")?.scrollIntoView({behavior:"smooth"})}>Search</button></div>
      <div className="hero-note"><span className="avatars"><i>A</i><i>N</i><i>K</i></span> Discover independent businesses around you</div></div>
      <div className="hero-art"><div className="hero-photo"><div className="photo-label">MADE WITH CARE <b>✳</b></div><div className="photo-caption">Thoughtful finds,<br/>made to last.</div></div><div className="hero-side"><b>✳</b><span>Small details.<br/>Big character.</span></div><div className="float-note"><span><Store size={17}/></span><div><b>Local finds</b><small>Worth discovering</small></div></div></div>
    </section>

    <section className="trust"><div><span><Store size={18}/></span><p><b>Independent businesses</b><small>Discover something different</small></p></div><div><span><MapPin size={18}/></span><p><b>Local-first discovery</b><small>Explore your region and beyond</small></p></div><div><span><Package size={18}/></span><p><b>Clear order updates</b><small>Know what happens next</small></p></div></section>

    <section className="section" id="products"><div className="section-head"><div><div className="eyebrow">A FEW GOOD FINDS</div><h2>Discover something <em>new.</em></h2><p>Products from businesses doing things their own way.</p></div><a className="text-link" href="#all-products">Explore all products <ArrowRight size={16}/></a></div>
      <div className="filters"><div className="pills">{categories.map(c=><button key={c} className={category===c?"pill selected":"pill"} onClick={()=>setCategory(c)}>{c}</button>)}</div><span className="filter-label">Browse by category</span></div>
      <div className="products">{shown.map(p=><article className="product" key={p.id}><div className={"product-art "+p.tone}><span>{p.symbol}</span>{p.tag&&<label>{p.tag}</label>}<button className={saved.includes(p.id)?"save saved":"save"} aria-label="Save product" onClick={()=>setSaved(s=>s.includes(p.id)?s.filter(id=>id!==p.id):[...s,p.id])}><Heart size={17} fill={saved.includes(p.id)?"currentColor":"none"}/></button></div><div className="product-details"><small>{p.business} <i>· {p.place}</i></small><h3>{p.name}</h3><div className="price"><b>GH₵ {p.price.toFixed(2)}</b><button aria-label={"Add "+p.name+" to bag"} onClick={()=>add(p.name)}><Plus size={17}/></button></div></div></article>)}{shown.length===0&&<div className="empty">No products match that search. Try another name or category.</div>}</div>
      <div className="center"><a className="button outline" href="#all-products">See all products <ArrowRight size={16}/></a></div>
    </section>

    <section className="business-band" id="businesses"><div className="business-art"><span>GOOD<br/>BUSINESS<br/>✳</span></div><div className="business-copy"><div className="eyebrow">FOR THE PEOPLE BUILDING SOMETHING</div><h2>Your business<br/>deserves to be <em>seen.</em></h2><p>Bring your products, updates and customers together. Set up your storefront, share what’s new and manage orders in one place.</p><a className="button dark" href="#get-started">Bring your business to VENTRA <ArrowRight size={16}/></a><small>One workspace. More room to grow.</small></div></section>

    <section className="section feed-section" id="feed"><div className="section-head"><div><div className="eyebrow">MORE THAN A PRODUCT PAGE</div><h2>Meet the businesses <em>behind it.</em></h2><p>Follow along for new arrivals, ideas and everyday updates.</p></div><a className="text-link" href="#updates">See what’s happening <ArrowRight size={16}/></a></div>
      <div className="feed-grid"><article><div className="feed-art one"><small>THE MAKING OF</small><b>Something<br/>beautiful.</b></div><div className="feed-meta"><b>Clay & Form<small>New collection · Kumasi</small></b><a href="#businesses">Visit business <ArrowRight size={13}/></a></div></article><article><div className="feed-art two"><small>THE EVERYDAY EDIT</small><b>Made for<br/>your rhythm.</b></div><div className="feed-meta"><b>Northline<small>Brand update · Accra</small></b><a href="#businesses">Visit business <ArrowRight size={13}/></a></div></article><article><div className="feed-art three"><small>ROOTED IN CRAFT</small><b>Tradition,<br/>reimagined.</b></div><div className="feed-meta"><b>Woven Roots<small>Behind the craft · Bolgatanga</small></b><a href="#businesses">Visit business <ArrowRight size={13}/></a></div></article></div>
    </section>

    <section className="closing" id="get-started"><div className="eyebrow">A GOOD PLACE TO START</div><h2>Find your next<br/><em>favourite thing.</em></h2><p>Explore businesses, discover new products and make room for good finds.</p><a className="button light" href="#products">Start exploring <ArrowRight size={16}/></a></section>
    <footer id="about"><div className="footer-top"><a className="brand" href="#"><span className="brand-mark">v</span> VENTRA</a><p>Good businesses deserve<br/>to be discovered.</p><div className="footer-links"><a href="#discover">Discover</a><a href="#businesses">For businesses</a><a href="#about">About VENTRA</a><a href="#help">Help centre</a></div></div><div className="footer-bottom"><span>© 2026 VENTRA. All rights reserved.</span><span>Built for businesses. Made for everyone.</span><div><a href="#privacy">Privacy</a><a href="#terms">Terms</a></div></div></footer>
    {notice&&<div className="toast"><CheckCircle2 size={17}/>{notice}</div>}
  </main>;
}
