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
  TESTIMONIALS,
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
      {/* Hero */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Bespoke Event Styling &amp; Custom Cakes</span>
            <h1 className="display-lg">Make Every Celebration Unforgettable</h1>
            <p className="body-lg">
              From organic pastel balloon arches and intimate room transformations
              to handcrafted celebration cakes, we design cohesive, photogenic
              moments tailored to your home or venue.
            </p>
            <div className="hero-actions">
              <a href={buildHref('/decorations')} className="btn btn-primary">
                Explore Our Collection
              </a>
              <a href={buildHref('/contact')} className="btn btn-outline">
                Book Your Decoration
              </a>
            </div>
          </div>

          <div className="hero-media">
            <img
              src="./images/hero-arch.jpg"
              alt="Ivory, blush, and champagne organic balloon arch styled beside a celebration cake table"
            />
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
              <span className="eyebrow">Artisan Patisserie</span>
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

      {/* Why Hosts Choose Atelier Fête */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Our Craft</span>
              <h2 className="headline-lg">Why Hosts Choose Atelier Fête</h2>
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
              <span className="eyebrow">Recent Installations</span>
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

      {/* Testimonials */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">
                Client Notes · Editable Sample Placeholders
              </span>
              <h2 className="headline-lg">Words From Recent Celebrations</h2>
            </div>
          </div>

          <div className="grid-3">
            {TESTIMONIALS.map((note) => (
              <article key={note.id} className="testimonial-card">
                <blockquote>&ldquo;{note.quote}&rdquo;</blockquote>
                <div className="testimonial-author">
                  <strong>{note.author}</strong>
                  <span>{note.occasion}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
