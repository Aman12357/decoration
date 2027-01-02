import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS, SITE_CONFIG, buildWhatsAppUrl } from '../data/siteData.js';
import { buildHref } from '../lib/router.js';
import Breadcrumb from '../components/Breadcrumb.jsx';
import CtaBanner from '../components/CtaBanner.jsx';

const GALLERY_CATEGORIES = [
  'All Installations',
  'Birthday',
  'Baby Shower',
  'Anniversary',
  'Cakes',
];

export default function GalleryPage({ params }) {
  const [activeCategory, setActiveCategory] = useState('All Installations');
  const [activeItemId, setActiveItemId] = useState(null);

  useEffect(() => {
    const requestedId = params.get('item');
    if (requestedId && GALLERY_ITEMS.some((g) => g.id === requestedId)) {
      setActiveItemId(requestedId);
    }
  }, [params]);

  const filtered = useMemo(() => {
    if (activeCategory === 'All Installations') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeIndex = filtered.findIndex((item) => item.id === activeItemId);
  const activeItem =
    activeIndex >= 0
      ? filtered[activeIndex]
      : GALLERY_ITEMS.find((item) => item.id === activeItemId) || null;

  useEffect(() => {
    if (!activeItem) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveItemId(null);
      if (e.key === 'ArrowRight' && filtered.length > 1) {
        const nextIdx = (Math.max(activeIndex, 0) + 1) % filtered.length;
        setActiveItemId(filtered[nextIdx].id);
      }
      if (e.key === 'ArrowLeft' && filtered.length > 1) {
        const prevIdx =
          (Math.max(activeIndex, 0) - 1 + filtered.length) % filtered.length;
        setActiveItemId(filtered[prevIdx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem, activeIndex, filtered]);

  const stepLightbox = (delta) => {
    if (filtered.length < 2) return;
    const base = Math.max(activeIndex, 0);
    const nextIdx = (base + delta + filtered.length) % filtered.length;
    setActiveItemId(filtered[nextIdx].id);
  };

  return (
    <>
      <div className="container">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />
        <header className="page-hero">
          <span className="eyebrow">Design Inspiration</span>
          <div className="page-hero-row">
            <div>
              <h1 className="display-md">Celebration Gallery</h1>
              <p className="body-lg">
                Explore decoration and cake design references for different occasions.
                Use these examples to describe the style you would like to request.
              </p>
            </div>
            <span className="result-count">{filtered.length} design references</span>
          </div>
        </header>
      </div>

      <section className="section-tight">
        <div className="container">
          <div className="note-callout" role="note" style={{ marginBottom: 20 }}>
            Gallery images are illustrative references. They may not be photos of
            completed customer orders or work carried out by this studio. Ask the
            studio to confirm what can be recreated and the final quote.
          </div>
          <div className="filter-chips" role="group" aria-label="Filter gallery">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip${activeCategory === cat ? ' active' : ''}`}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="gallery-full-grid">
            {filtered.map((item) => (
              <article key={item.id} className="gallery-card">
                <button
                  type="button"
                  className="gallery-card-img-btn"
                  onClick={() => setActiveItemId(item.id)}
                  aria-label={`Inspect ${item.title}`}
                >
                  <img src={item.image} alt={item.title} decoding="async" />
                </button>
                <div className="gallery-card-caption">
                  <div>
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <a
                    href={buildHref(item.linkTo)}
                    className="btn btn-outline btn-sm"
                    aria-label={`View details for ${item.title}`}
                  >
                    View <ArrowRight size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeItem && (
        <div
          className="lightbox-backdrop"
          onClick={() => setActiveItemId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActiveItemId(null)}
              aria-label="Close lightbox"
            >
              <X size={18} />
            </button>

            <div className="lightbox-image-wrap">
              <img src={activeItem.image} alt={activeItem.title} />
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox-nav prev"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="lightbox-nav next"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next photo"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <div className="lightbox-footer">
              <div>
                <span className="eyebrow">{activeItem.category}</span>
                <h3>{activeItem.title}</h3>
                <p>{activeItem.caption}</p>
              </div>
              <div className="lightbox-actions">
                <a
                  href={buildHref(activeItem.linkTo)}
                  className="btn btn-outline btn-sm"
                  onClick={() => setActiveItemId(null)}
                >
                  View Setup
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hi ${SITE_CONFIG.brandName}, I saw "${activeItem.title}" in your gallery and would love something similar for my event.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp btn-sm"
                >
                  <MessageCircle size={14} />
                  Request This Look
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <CtaBanner />
    </>
  );
}
