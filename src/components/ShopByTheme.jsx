import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, X, Search } from 'lucide-react';
import { getSiteContent, DECORATION_PACKAGES, formatPrice } from '../data/siteData.js';
import { buildHref, useRouter } from '../lib/router.js';

export const PARTY_THEMES = [
  { id: 'baby-shark', label: 'Baby Shark', image: './images/themes/baby-shark.webp', desc: 'Ocean-blue balloon garlands, wave backdrops & cheerful aquatic accents.' },
  { id: 'barbie', label: 'Barbie', image: './images/themes/barbie.webp', desc: 'Pink shimmer wall, star cutouts, bow accents & blush organic arch.' },
  { id: 'boss-baby', label: 'Boss Baby', image: './images/themes/boss-baby.webp', desc: 'Midnight blue, crisp white & gold balloon ring with bow-tie accents.' },
  { id: 'cocomelon', label: 'Cocomelon', image: './images/themes/cocomelon.webp', desc: 'Playful lime green, pastel yellow & bright melon-toned kids arch.' },
  { id: 'frozen', label: 'Frozen', image: './images/themes/frozen.webp', desc: 'Ice blue, snowflake silver & pearl white fairy-lit backdrop setup.' },
  { id: 'jungle', label: 'Jungle', image: './images/themes/jungle.webp', desc: 'Safari greens, warm gold balloons, tropical leaves & animal cutouts.' },
  { id: 'mermaid', label: 'Mermaid', image: './images/themes/mermaid.webp', desc: 'Pastel teal, lavender & pearlescent shell balloon installation.' },
  { id: 'mickey-minnie', label: 'Mickey Minnie', image: './images/themes/mickey-minnie.webp', desc: 'Classic red, black, ivory & polka-dot bow celebration backdrop.' },
  { id: 'princess', label: 'Princess', image: './images/themes/princess.webp', desc: 'Soft blush, champagne gold & glowing tiara balloon arch.' },
  { id: 'sports', label: 'Sports', image: './images/themes/sports.webp', desc: 'Cricket & team-colour balloon arches, pennant flags & trophy props.' },
  { id: 'superhero', label: 'Superhero', image: './images/themes/superhero.webp', desc: 'Bold red, royal blue & yellow comic-style balloon ring setup.' },
  { id: 'unicorn', label: 'Unicorn', image: './images/themes/unicorn.webp', desc: 'Pastel rainbow arch, shimmering clouds & golden horn centerpiece.' },
];

const FALLBACK_IMAGE = './images/hero-arch.jpg';

export default function ShopByTheme({ lowestPriceLabel = '₹2,499' }) {
  const [selectedThemeId, setSelectedThemeId] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('recommended');
  const [, setCatalogueVersion] = useState(0);
  const { navigate } = useRouter();

  useEffect(() => {
    const refreshCatalogue = () => setCatalogueVersion(version => version + 1);
    window.addEventListener('site-content-updated', refreshCatalogue);
    return () => window.removeEventListener('site-content-updated', refreshCatalogue);
  }, []);

  const savedTheme = selectedThemeId ? getSiteContent()[`theme:${selectedThemeId}`] || {} : {};
  const selectedTheme = PARTY_THEMES.find(theme => theme.id === selectedThemeId);
  const themeImage = savedTheme.image || selectedTheme?.image || FALLBACK_IMAGE;
  const themeDescription = savedTheme.desc || selectedTheme?.desc || '';
  const themeDesigns = selectedThemeId
    ? DECORATION_PACKAGES.filter(item => Array.isArray(item.themeIds) && item.themeIds.includes(selectedThemeId))
    : [];
  const categories = ['All', ...new Set(themeDesigns.map(item => item.category || 'Other'))];
  const query = search.trim().toLowerCase();
  const visibleDesigns = themeDesigns
    .filter(item => category === 'All' || (item.category || 'Other') === category)
    .filter(item => !query || [item.name, item.category, item.shortDesc, item.sku].some(value => String(value || '').toLowerCase().includes(query)))
    .slice()
    .sort((a, b) => sort === 'price-low' ? Number(a.price) - Number(b.price) : sort === 'price-high' ? Number(b.price) - Number(a.price) : 0);

  const selectTheme = (id) => {
    setSelectedThemeId(current => current === id ? null : id);
    setSearch('');
    setCategory('All');
    setSort('recommended');
  };
  const scrollToHowToBook = () => document.getElementById('how-to-book')?.scrollIntoView({ behavior: 'smooth' });
  const handleImageError = event => {
    if (event.currentTarget.dataset.fallbackApplied) return;
    event.currentTarget.dataset.fallbackApplied = 'true';
    event.currentTarget.src = FALLBACK_IMAGE;
  };

  return (
    <section className="theme-section" aria-labelledby="kids-theme-heading">
      <div className="theme-intro">
        <h2 id="kids-theme-heading" className="theme-title-main">Kids Theme 1st Birthday Decoration</h2>
        <div className="theme-meta-links"><span>From <strong>{lowestPriceLabel}</strong></span><button type="button" onClick={scrollToHowToBook}>How to book</button><a href={buildHref('/about')}>Guide</a><a href={buildHref('/contact')}>FAQs</a><a href={buildHref('/about')} className="theme-about-link">About <ChevronDown size={13} aria-hidden="true" /></a></div>
      </div>
      <div className="theme-heading-row">
        <h3 className="theme-heading">Shop by theme</h3>
        <button type="button" className="theme-view-all" onClick={() => setExpanded(value => !value)} aria-expanded={expanded}>{expanded ? 'Show less' : `View all ${PARTY_THEMES.length}`}{expanded ? <ChevronUp size={15}/> : <ChevronDown size={15}/>}</button>
      </div>
      <div className={`theme-strip${expanded ? ' theme-strip-expanded' : ''}`} role="list" aria-label="Party decoration themes">
        {PARTY_THEMES.map(theme => {
          const active = selectedThemeId === theme.id;
          const saved = getSiteContent()[`theme:${theme.id}`] || {};
          return <button key={theme.id} type="button" role="listitem" className={`theme-card${active ? ' active' : ''}`} onClick={() => selectTheme(theme.id)} aria-pressed={active}>
            <span className="theme-circle"><img src={saved.image || theme.image} onError={handleImageError} alt={theme.label} className="theme-photo" decoding="async"/></span><span className="theme-label">{theme.label}</span>
          </button>;
        })}
      </div>
      {selectedTheme && <div className="theme-detail-bar theme-detail-panel" role="region" aria-label={`${selectedTheme.label} theme catalogue`}>
        <div className="theme-detail-left"><img src={themeImage} onError={handleImageError} alt={selectedTheme.label} className="theme-detail-thumb"/><div><strong>{selectedTheme.label} Theme Decoration</strong><span>{themeDescription}</span></div></div>
        <div className="theme-catalogue">
          <div className="theme-catalogue-heading"><strong>Available designs in {selectedTheme.label}</strong><span>{themeDesigns.length} assigned design{themeDesigns.length === 1 ? '' : 's'} · Designs assigned to other themes are not included.</span></div>
          {themeDesigns.length > 0 && <div className="theme-catalogue-controls">
            <label className="theme-catalogue-search"><Search size={15}/><input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search this theme's designs" aria-label="Search this theme's designs"/></label>
            <select value={category} onChange={event => setCategory(event.target.value)} aria-label="Filter by category">{categories.map(value => <option key={value} value={value}>{value === 'All' ? 'All categories' : value}</option>)}</select>
            <select value={sort} onChange={event => setSort(event.target.value)} aria-label="Sort designs"><option value="recommended">Recommended</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select>
          </div>}
          {visibleDesigns.length ? <div className="theme-design-grid">{visibleDesigns.map(item => <article className="theme-design-card" key={item.id}>
            <img src={item.image || FALLBACK_IMAGE} onError={handleImageError} alt={item.name} loading="lazy"/>
            <div className="theme-design-info"><strong>{item.name}</strong><span>{item.shortDesc || 'Contact us for design details and customisation.'}</span><b>{formatPrice(item.price)}</b><button type="button" onClick={() => navigate(`/item/${item.kind}/${item.slug}`)}>View details &amp; order</button></div>
          </article>)}</div> : themeDesigns.length ? <div className="theme-no-designs"><strong>No matching designs found.</strong><p>Try a different search or category filter.</p><button type="button" className="theme-reset-btn" onClick={() => { setSearch(''); setCategory('All'); }}>Clear filters</button></div> : <div className="theme-no-designs"><strong>No designs assigned to {selectedTheme.label} yet.</strong><p>Add or edit a decoration in Admin → Website content → Catalogue, then select {selectedTheme.label} under “Show this design under these themes”. Only explicitly assigned designs appear in this theme.</p></div>}
        </div>
        <div className="theme-detail-actions"><button type="button" className="theme-clear-btn" onClick={() => setSelectedThemeId(null)} aria-label="Close theme catalogue"><X size={16}/></button></div>
      </div>}
    </section>
  );
}
