import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl, getSiteContent, DECORATION_PACKAGES, formatPrice } from '../data/siteData.js';
import { buildHref } from '../lib/router.js';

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

export default function ShopByTheme({ lowestPriceLabel = '₹2,499' }) {
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [selectedDesign, setSelectedDesign] = useState(null);
  useEffect(() => {
    const applyThemeImages = () => {
      const content = getSiteContent();
      PARTY_THEMES.forEach(theme => {
        const saved = content[`theme:${theme.id}`];
        if (saved?.image) theme.image = saved.image;
        if (saved?.desc) theme.desc = saved.desc;
      });
      setSelectedTheme(current => current ? { ...current, ...(content[`theme:${current.id}`] || {}) } : current);
    };
    applyThemeImages();
    window.addEventListener('site-content-updated', applyThemeImages);
    return () => window.removeEventListener('site-content-updated', applyThemeImages);
  }, []);

  const themeDesigns = useMemo(() => selectedTheme
    ? DECORATION_PACKAGES.filter(item => Array.isArray(item.themeIds) && item.themeIds.includes(selectedTheme.id))
    : [], [selectedTheme]);
  const categories = [...new Set(themeDesigns.map(item => item.category || 'Other'))];
  const scrollToHowToBook = () => document.getElementById('how-to-book')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="theme-section" aria-labelledby="kids-theme-heading">
      <div className="theme-intro">
        <h2 id="kids-theme-heading" className="theme-title-main">Kids Theme 1st Birthday Decoration</h2>
        <div className="theme-meta-links"><span>From <strong>{lowestPriceLabel}</strong></span><button type="button" onClick={scrollToHowToBook}>How to book</button><a href={buildHref('/about')}>Guide</a><a href={buildHref('/contact')}>FAQs</a><a href={buildHref('/about')} className="theme-about-link">About <ChevronDown size={13} aria-hidden="true" /></a></div>
      </div>
      <div className="theme-heading-row">
        <h3 className="theme-heading">Shop by theme</h3>
        <button type="button" className="theme-view-all" onClick={() => setExpanded(v => !v)} aria-expanded={expanded}>{expanded ? 'Show less' : `View all ${PARTY_THEMES.length}`}{expanded ? <ChevronUp size={15}/> : <ChevronDown size={15}/>}</button>
      </div>
      <div className={`theme-strip${expanded ? ' theme-strip-expanded' : ''}`} role="list" aria-label="Party decoration themes">
        {PARTY_THEMES.map(theme => {
          const active = selectedTheme?.id === theme.id;
          return <button key={theme.id} type="button" role="listitem" className={`theme-card${active ? ' active' : ''}`} onClick={() => { setSelectedTheme(active ? null : theme); setSelectedDesign(null); }} aria-pressed={active}>
            <span className="theme-circle"><img src={theme.image} alt={theme.label} className="theme-photo" decoding="async"/></span><span className="theme-label">{theme.label}</span>
          </button>;
        })}
      </div>
      {selectedTheme && <div className="theme-detail-bar theme-detail-panel" role="region" aria-label={`${selectedTheme.label} theme catalogue`}>
        <div className="theme-detail-left"><img src={selectedTheme.image} alt={selectedTheme.label} className="theme-detail-thumb"/><div><strong>{selectedTheme.label} Theme Decoration</strong><span>{selectedTheme.desc}</span></div></div>
        <div className="theme-catalogue">
          <div className="theme-catalogue-heading"><strong>Available designs in {selectedTheme.label}</strong><span>Only designs assigned to this theme are shown here.</span></div>
          {categories.length ? categories.map(category => <section className="theme-catalogue-category" key={category}>
            <h4>{category}</h4>
            <div className="theme-design-grid">{themeDesigns.filter(item => (item.category || 'Other') === category).map(item => <article className="theme-design-card" key={item.id}>
              <img src={item.image} alt={item.name} loading="lazy"/>
              <div className="theme-design-info"><strong>{item.name}</strong><span>{item.shortDesc}</span><b>{formatPrice(item.price)}</b><button type="button" onClick={() => setSelectedDesign(item)}>Select this design</button></div>
            </article>)}</div>
          </section>) : <div className="theme-no-designs"><strong>No designs assigned to {selectedTheme.label} yet.</strong><p>The admin can add designs or edit existing designs and assign them to this theme. A design will not appear under any other theme unless it is explicitly assigned there.</p></div>}
          {selectedDesign && <div className="theme-selected-design"><span>Selected: <strong>{selectedDesign.name}</strong></span><a className="btn btn-whatsapp btn-sm" href={buildWhatsAppUrl(`Hi ${SITE_CONFIG.brandName}, I am interested in the ${selectedTheme.label} theme and this design: ${selectedDesign.name}. Please share availability and confirm the final price.`)} target="_blank" rel="noreferrer"><MessageCircle size={14}/> Enquire on WhatsApp</a></div>}
        </div>
        <div className="theme-detail-actions"><button type="button" className="theme-clear-btn" onClick={() => { setSelectedTheme(null); setSelectedDesign(null); }} aria-label="Close theme catalogue"><X size={16}/></button></div>
      </div>}
    </section>
  );
}
