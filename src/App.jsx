import React, { useMemo, useState } from 'react';
import { Search, Menu, X, ChevronDown, SlidersHorizontal, ArrowRight, Heart, MessageCircle, MapPin, Phone, Instagram, Facebook, Sparkles, Clock3, ShieldCheck } from 'lucide-react';

const categories = ['All Decorations', 'Baby Shower', 'Birthday', 'Anniversary', 'Welcome Baby', 'Room Decoration'];
const products = [
  { id: 1, name: 'Pastel Dream Baby Shower', type: 'Baby Shower', price: 2499, old: 3199, tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=85', desc: 'Soft pastel balloon arch with a picture-perfect backdrop.' },
  { id: 2, name: 'Oh Baby Balloon Backdrop', type: 'Baby Shower', price: 1899, old: 2399, tag: 'Popular', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85', desc: 'A beautiful backdrop for celebrating the mom-to-be.' },
  { id: 3, name: 'Elegant Mom-to-Be Setup', type: 'Baby Shower', price: 3499, old: 4299, tag: 'Premium', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85', desc: 'An elegant celebration corner with coordinated details.' },
  { id: 4, name: 'Little Star Welcome Decor', type: 'Welcome Baby', price: 2799, old: 3399, tag: '', image: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&w=900&q=85', desc: 'Welcome your little one with a warm, joyful setup.' },
  { id: 5, name: 'Blush & Gold Celebration', type: 'Baby Shower', price: 3999, old: 4799, tag: 'Trending', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85', desc: 'Blush tones and golden accents for a special day.' },
  { id: 6, name: 'Intimate Home Celebration', type: 'Baby Shower', price: 1599, old: 1999, tag: '', image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=85', desc: 'A simple, lovely setup for a celebration at home.' },
  { id: 7, name: 'Birthday Balloon Surprise', type: 'Birthday', price: 2299, old: 2899, tag: 'Popular', image: 'https://images.unsplash.com/photo-1533294455009-a7f1a5b4b5b0?auto=format&fit=crop&w=900&q=85', desc: 'A cheerful balloon arrangement to make them smile.' },
  { id: 8, name: 'Classic Anniversary Corner', type: 'Anniversary', price: 2999, old: 3699, tag: '', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85', desc: 'A romantic corner styled for your special milestone.' }
];

const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

function App() {
  const [active, setActive] = useState('All Decorations');
  const [sort, setSort] = useState('Featured');
  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState(10000);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [saved, setSaved] = useState([]);

  const visibleProducts = useMemo(() => {
    let result = products.filter(p => (active === 'All Decorations' || p.type === active) && p.price <= maxPrice && (p.name + p.desc).toLowerCase().includes(search.toLowerCase()));
    if (sort === 'Price: Low to High') result.sort((a,b) => a.price - b.price);
    if (sort === 'Price: High to Low') result.sort((a,b) => b.price - a.price);
    return result;
  }, [active, sort, search, maxPrice]);

  const whatsapp = name => `https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(`Hi, I am interested in ${name}. Please share availability and details.`) }`;

  return <div className="site-shell">
    <div className="announcement">Thoughtful details. Beautiful celebrations. <span>Made special, just for you.</span></div>
    <header className="header">
      <a className="brand" href="#"><span className="brand-mark"><Sparkles size={19}/></span><span>celebration<span className="brand-light">studio</span><small>DECOR THAT MAKES MEMORIES</small></span></a>
      <nav className={mobileOpen ? 'nav nav-open' : 'nav'}>
        <a href="#home" onClick={() => setMobileOpen(false)}>Home</a>
        <a href="#collections" onClick={() => setMobileOpen(false)}>Decorations</a>
        <a href="#collections" onClick={() => setMobileOpen(false)}>Cakes</a>
        <a href="#gallery" onClick={() => setMobileOpen(false)}>Gallery</a>
        <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
        <a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
      </nav>
      <div className="header-actions"><a className="call-link" href="tel:+91XXXXXXXXXX"><Phone size={16}/> Call us</a><button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button></div>
    </header>

    <main>
      <div className="breadcrumb"><a href="#">Home</a><span>/</span><span>Decorations</span><span>/</span><strong>Baby Shower</strong></div>

      <section className="category-hero" id="home">
        <div className="hero-copy">
          <span className="eyebrow"><span/> CELEBRATE THE LITTLE MIRACLE</span>
          <h1>Baby Shower<br/><em>Decorations</em></h1>
          <p>Beautifully styled moments for the mom-to-be. Find a setup that feels just as special as the celebration.</p>
          <a className="primary-btn" href="#collections">Explore decorations <ArrowRight size={17}/></a>
          <div className="hero-note"><span><Sparkles size={15}/> Thoughtfully styled</span><span><ShieldCheck size={15}/> Made for your moment</span></div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1400&q=90" alt="Beautiful pastel celebration balloon decorations"/>
          <div className="image-caption"><span>THE BABY SHOWER EDIT</span><strong>A day to remember, forever.</strong></div>
          <div className="floating-note"><span className="note-icon"><Heart size={17}/></span><span><strong>Made with love</strong><small>Every little detail matters</small></span></div>
        </div>
      </section>

      <section className="trust-strip">
        <div><Sparkles/><span><strong>Personalised styling</strong><small>Made around your vision</small></span></div>
        <div><Clock3/><span><strong>Timely setup</strong><small>Planned for your event</small></span></div>
        <div><ShieldCheck/><span><strong>Clear packages</strong><small>No confusing inclusions</small></span></div>
        <div><MessageCircle/><span><strong>Easy enquiries</strong><small>Talk to us on WhatsApp</small></span></div>
      </section>

      <section className="collection-section" id="collections">
        <div className="section-heading">
          <div><span className="eyebrow">FIND YOUR CELEBRATION STYLE</span><h2>Baby shower <em>favourites</em></h2><p>Explore thoughtfully put-together decoration ideas for your special day.</p></div>
          <span className="product-count">{visibleProducts.length} designs</span>
        </div>
        <div className="category-pills">{categories.map(c => <button key={c} className={active === c ? 'category-pill active' : 'category-pill'} onClick={() => setActive(c)}>{c}</button>)}</div>
        <div className="toolbar">
          <label className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search decorations"/></label>
          <label className="price-filter"><SlidersHorizontal size={16}/><span>Up to {money(maxPrice)}</span><input type="range" min="1500" max="10000" step="500" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))}/></label>
          <label className="sort-select">Sort by <select value={sort} onChange={e => setSort(e.target.value)}><option>Featured</option><option>Price: Low to High</option><option>Price: High to Low</option></select><ChevronDown size={14}/></label>
        </div>

        {visibleProducts.length ? <div className="product-grid">{visibleProducts.map(p => <article className="product-card" key={p.id}>
          <div className="product-image"><img src={p.image} alt={p.name} loading="lazy"/>{p.tag && <span className="product-tag">{p.tag}</span>}<button className={saved.includes(p.id) ? 'save-btn saved' : 'save-btn'} onClick={() => setSaved(old => old.includes(p.id) ? old.filter(x => x !== p.id) : [...old,p.id])} aria-label="Save product"><Heart size={17} fill={saved.includes(p.id) ? 'currentColor' : 'none'}/></button></div>
          <div className="product-info"><span className="product-type">{p.type}</span><h3>{p.name}</h3><p>{p.desc}</p><div className="product-bottom"><div><strong>{money(p.price)}</strong><del>{money(p.old)}</del></div><a href={whatsapp(p.name)} target="_blank" rel="noreferrer" className="view-btn">Enquire <ArrowRight size={15}/></a></div></div>
        </article>)}</div> : <div className="empty-state"><Search size={28}/><h3>No designs found</h3><p>Try another search or adjust your filters.</p><button onClick={() => {setSearch('');setMaxPrice(10000);setActive('All Decorations')}}>Clear filters</button></div>}
      </section>

      <section className="story-section" id="about">
        <div className="story-image"><img src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1100&q=85" alt="Beautifully styled celebration table"/></div>
        <div className="story-copy"><span className="eyebrow">A LITTLE MORE PERSONAL</span><h2>Your celebration,<br/><em>your kind of beautiful.</em></h2><p>From a cosy home gathering to a beautifully styled backdrop, we help bring your ideas to life with thoughtful details and a personal touch.</p><a className="text-link" href="#contact">Tell us what you have in mind <ArrowRight size={17}/></a></div>
      </section>

      <section className="cta-section" id="contact"><div><span className="eyebrow">LET'S MAKE IT SPECIAL</span><h2>Have a celebration in mind?</h2><p>Share your date, venue and favourite style. We'll help you find the right setup.</p></div><a className="primary-btn light-btn" href={whatsapp('a custom celebration setup')} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Chat on WhatsApp</a></section>
    </main>

    <footer className="footer" id="gallery"><div className="footer-main"><div className="footer-brand"><a className="brand" href="#"><span className="brand-mark"><Sparkles size={19}/></span><span>celebration<span className="brand-light">studio</span><small>DECOR THAT MAKES MEMORIES</small></span></a><p>Thoughtful decoration for life's happiest moments.</p><div className="socials"><a href="#" aria-label="Instagram"><Instagram/></a><a href="#" aria-label="Facebook"><Facebook/></a></div></div><div><h4>Explore</h4><a href="#collections">Baby Shower</a><a href="#collections">Birthday Decor</a><a href="#collections">Anniversary</a><a href="#collections">Welcome Baby</a></div><div><h4>Get in touch</h4><a href="tel:+91XXXXXXXXXX"><Phone size={15}/> +91 XXXXX XXXXX</a><a href="#contact"><MapPin size={15}/> Your city, India</a><a href={whatsapp('your event')}><MessageCircle size={15}/> WhatsApp us</a></div></div><div className="footer-bottom"><span>© 2026 Celebration Studio. All rights reserved.</span><span>Made for moments that matter.</span></div></footer>
  </div>;
}

export default App;