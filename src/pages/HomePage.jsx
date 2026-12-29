import React from 'react';
import {
  ArrowRight,
  Baby,
  CakeSlice,
  Clock3,
  Heart,
  MessageCircle,
  Palette,
  PartyPopper,
} from 'lucide-react';
import {
  CAKES,
  CRAFT_PILLARS,
  DECORATION_PACKAGES,
  FEATURED_CATEGORIES,
  GALLERY_ITEMS,
} from '../data/siteData.js';
import { buildHref } from '../lib/router.js';
import ProductCard from '../components/ProductCard.jsx';
import CtaBanner from '../components/CtaBanner.jsx';

const ICONS = {
  PartyPopper,
  Heart,
  Baby,
  CakeSlice,
  Palette,
  Clock3,
  MessageCircle,
};

export default function HomePage({ savedIds, onToggleSave }) {
  const popularDecorations = DECORATION_PACKAGES.filter((item) => item.featured);
  const featuredCakes = CAKES.filter((item) => item.featured);
  const previewGallery = GALLERY_ITEMS.filter((item) => item.featuredHome);

  return (
    <>
      {/* Bold celebration hero */}
      <section className="hero-section hero-bold">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow hero-kicker">Birthdays • Anniversaries • Special moments</span>
            <h1 className="display-lg">MAKE IT A<br /><span>BIG</span> CELEBRATION.</h1>
            <p className="body-lg">
              Stunning balloon setups, beautiful birthday surprises and freshly made cakes.
              Tell us what you’re celebrating — we’ll help make it unforgettable.
            </p>
            <div className="hero-actions">
              <a href={buildHref('/decorations')} className="btn btn-primary">
                Explore Decorations <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href={buildHref('/cakes')} className="btn btn-outline">
                Find Your Cake
              </a>
            </div>
            <div className="hero-note"><span className="hero-note-dot" /> Made for your moments. Planned with you.</div>
          </div>
          <div className="hero-media hero-bold-media">
            <img
              src="./images/hero-arch.jpg"
              alt="Colourful balloon arch and decorated celebration table"
            />
            <div className="hero-image-label"><strong>YOUR DAY.</strong><span>YOUR KIND OF MAGIC.</span></div>
            <div className="hero-sticker">LET'S<br />CELEBRATE!</div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Curated Services</span>
              <h2 className="headline-lg">Featured Categories</h2>
            </div>
            <a href={buildHref('/decorations')} className="section-link">
              View all categories <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="grid-4">
            {FEATURED_CATEGORIES.map((cat) => {
              const Icon = ICONS[cat.icon] || PartyPopper;
              return (
                <a
                  key={cat.id}
                  href={buildHref(cat.to, cat.params)}
                  className="feature-card"
                >
                  <span className="icon-badge" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3>{cat.title}</h3>
                  <p>{cat.desc}</p>
                  <span className="card-inline-link">
                    {cat.linkLabel} <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Decoration Packages */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Signature Setups</span>
              <h2 className="headline-lg">Popular Decoration Packages</h2>
            </div>
            <a href={buildHref('/decorations')} className="section-link">
              Explore all decorations <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="grid-3">
            {popularDecorations.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                isSaved={savedIds.includes(item.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Celebration Cakes */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Freshly Baked Celebration Cakes</span>
              <h2 className="headline-lg">Featured Celebration Cakes</h2>
            </div>
            <a href={buildHref('/cakes')} className="section-link">
              View full cake menu <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="grid-3">
            {featuredCakes.map((cake) => (
              <ProductCard
                key={cake.id}
                item={cake}
                isSaved={savedIds.includes(cake.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Celebration Services */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Our Craft</span>
              <h2 className="headline-lg">Why Choose Our Celebration Services</h2>
            </div>
          </div>

          <div className="grid-4">
            {CRAFT_PILLARS.map((pillar) => {
              const Icon = ICONS[pillar.icon] || Palette;
              return (
                <article key={pillar.title} className="feature-card">
                  <span className="icon-badge" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Celebration Gallery */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Design Inspiration</span>
              <h2 className="headline-lg">Celebration Gallery</h2>
            </div>
            <a href={buildHref('/gallery')} className="section-link">
              Open full gallery <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="gallery-preview-grid">
            {previewGallery.map((tile) => (
              <a
                key={tile.id}
                href={buildHref('/gallery', { item: tile.id })}
                className="gallery-tile"
                aria-label={`View ${tile.title} in gallery`}
              >
                <img src={tile.image} alt={tile.title} loading="lazy" />
                <div className="gallery-tile-overlay">
                  <span>{tile.category}</span>
                  <strong>{tile.title}</strong>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
