import React, { useMemo, useState } from 'react';
import { Search, Menu, X, Heart, Phone, MessageCircle, MapPin } from 'lucide-react';

const categories = ['All', 'Baby Shower', 'Birthday', 'Anniversary', 'Welcome Baby', 'Room Decoration'];
const products = [
  { id: 1, name: 'Pastel Baby Shower Decoration', type: 'Baby Shower', price: 2499, image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=85', desc: 'Pastel balloon arch and a simple photo backdrop.' },
  { id: 2, name: 'Oh Baby Balloon Backdrop', type: 'Baby Shower', price: 1899, image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85', desc: 'A balloon backdrop for your baby shower.' },
  { id: 3, name: 'Mom-to-Be Decoration', type: 'Baby Shower', price: 3499, image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85', desc: 'A decorated corner for a special family occasion.' },
  { id: 4, name: 'Welcome Baby Decoration', type: 'Welcome Baby', price: 2799, image: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&w=900&q=85', desc: 'A warm welcome setup for your little one.' },
  { id: 5, name: 'Blush and Gold Decoration', type: 'Baby Shower', price: 3999, image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85', desc: 'Blush colours with gold details.' },
  { id: 6, name: 'Small Home Celebration', type: 'Baby Shower', price: 1599, image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=85', desc: 'A simple decoration setup for home.' },
  { id: 7, name: 'Birthday Balloon Decoration', type: 'Birthday', price: 2299, image: 'https://images.unsplash.com/photo-1533294455009-a7f1a5b4b5b0?auto=format&fit=crop&w=900&q=85', desc: 'Colourful balloons for a birthday party.' },
  { id: 8, name: 'Anniversary Decoration', type: 'Anniversary', price: 2999, image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85', desc: 'A simple romantic decoration setup.' }
];

const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
const whatsapp = name => `https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(`Hello, I am interested in ${name}. Please share details and availability.`)}`;

export default function App() {
  const [active, setActive] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('Featured');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [saved, setSaved] = useState([]);

  const visibleProducts = useMemo(() => {
    const list = products.filter(product =>
      (active === 'All' || product.type === active) &&
      (product.name + ' ' + product.desc).toLowerCase().includes(search.toLowerCase())
    );
    if (sort === 'Price: Low to High') list.sort((a, b) => a.price - b.price);
    if (sort === 'Price: High to Low') list.sort((a, b) => b.price - a.price);
    return list;
  }, [active, search, sort]);

  return (
    <div className="site">
      <header className="header">
        <a className="brand" href="#home">Celebration Studio</a>
        <button className="menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={mobileOpen ? 'navigation open' : 'navigation'}>
          <a href="#home" onClick={() => setMobileOpen(false)}>Home</a>
          <a href="#decorations" onClick={() => setMobileOpen(false)}>Decorations</a>
          <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
        </nav>
        <a className="header-phone" href="tel:+91XXXXXXXXXX"><Phone size={15} /> Call us</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-text">
            <p className="small-heading">DECORATIONS FOR YOUR SPECIAL DAYS</p>
            <h1>Make your celebrations special</h1>
            <p>Balloon decorations and party setups for birthdays, baby showers, anniversaries and more.</p>
            <a className="button" href="#decorations">View decorations</a>
          </div>
          <img className="hero-image" src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1400&q=90" alt="Balloon decoration for a celebration" />
        </section>

        <section className="catalogue" id="decorations">
          <div className="section-title">
            <div>
              <h2>Our decorations</h2>
              <p>Choose a design and contact us for booking and details.</p>
            </div>
            <span>{visibleProducts.length} items</span>
          </div>

          <div className="filters">
            <div className="category-list">
              {categories.map(category => (
                <button key={category} className={active === category ? 'category active' : 'category'} onClick={() => setActive(category)}>{category}</button>
              ))}
            </div>
            <div className="filter-row">
              <label className="search">
                <Search size={17} />
                <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search decorations" />
              </label>
              <select aria-label="Sort decorations" value={sort} onChange={event => setSort(event.target.value)}>
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          {visibleProducts.length ? (
            <div className="products">
              {visibleProducts.map(product => (
                <article className="product" key={product.id}>
                  <div className="product-photo">
                    <img src={product.image} alt={product.name} loading="lazy" />
                    <button className={saved.includes(product.id) ? 'wishlist saved' : 'wishlist'} onClick={() => setSaved(current => current.includes(product.id) ? current.filter(id => id !== product.id) : [...current, product.id])} aria-label="Save decoration">
                      <Heart size={18} fill={saved.includes(product.id) ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <div className="product-details">
                    <p className="product-category">{product.type}</p>
                    <h3>{product.name}</h3>
                    <p className="description">{product.desc}</p>
                    <div className="product-footer">
                      <strong>{money(product.price)}</strong>
                      <a href={whatsapp(product.name)} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No decorations found. Try a different search.</p>
              <button onClick={() => { setSearch(''); setActive('All'); }}>Clear search</button>
            </div>
          )}
        </section>

        <section className="about" id="about">
          <h2>About us</h2>
          <p>We help make birthdays, baby showers and family celebrations memorable with balloon decorations and custom party setups. Contact us to discuss your event, date and preferred design.</p>
        </section>

        <section className="contact" id="contact">
          <div>
            <h2>Planning a celebration?</h2>
            <p>Tell us what you have in mind. We will help you choose a decoration for your occasion.</p>
          </div>
          <a className="button" href={whatsapp('a custom decoration setup')} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Contact on WhatsApp</a>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">Celebration Studio</a>
        <div className="footer-contact">
          <a href="tel:+91XXXXXXXXXX"><Phone size={14} /> +91 XXXXX XXXXX</a>
          <span><MapPin size={14} /> Your city, India</span>
        </div>
        <p>© 2026 Celebration Studio. All rights reserved.</p>
      </footer>
    </div>
  );
}
