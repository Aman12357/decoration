import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Heart,
  MapPin,
  Maximize2,
  MessageCircle,
  Package,
  Share2,
  ShieldCheck,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import {
  CAKES,
  DECORATION_PACKAGES,
  SITE_CONFIG,
  buildWhatsAppUrl,
  findCatalogItem,
  formatPrice,
} from '../data/siteData.js';
import { buildHref } from '../lib/router.js';
import ProductCard from '../components/ProductCard.jsx';

export default function ItemDetailPage({
  kind,
  slug,
  savedIds,
  onToggleSave,
  city = 'Kanpur',
  onOpenCityModal = () => {},
}) {
  const item = findCatalogItem(kind, slug);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [weightIdx, setWeightIdx] = useState(0);
  const [eggless, setEggless] = useState(false);
  const [inscription, setInscription] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setWeightIdx(item?.defaultWeightIndex ?? 0);
    setEggless(false);
    setInscription('');
    setLightboxOpen(false);
    setCopied(false);
  }, [kind, slug, item?.defaultWeightIndex]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  if (!item) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h1 className="headline-lg">We could not find that item</h1>
          <p>It may have moved or been updated in the catalog.</p>
          <a href={buildHref('/decorations')} className="btn btn-primary">
            Explore Decorations
          </a>
        </div>
      </div>
    );
  }

  const isCake = item.kind === 'cake';
  const gallery =
    item.gallery && item.gallery.length ? item.gallery : [item.image];
  const isSaved = savedIds.includes(item.id);
  const selectedWeight = isCake
    ? item.weights[weightIdx] || item.weights[0]
    : null;
  const displayPrice = isCake ? selectedWeight.price : item.price;

  const pairing = isCake
    ? DECORATION_PACKAGES.find((d) => d.slug === item.pairWithDecorSlug)
    : CAKES.find((c) => c.slug === item.pairWithCakeSlug);

  const related = (isCake ? CAKES : DECORATION_PACKAGES)
    .filter((entry) => entry.id !== item.id)
    .slice(0, 4);

  const stepImage = (delta) => {
    if (gallery.length < 2) return;
    setActiveImageIdx(
      (prev) => (prev + delta + gallery.length) % gallery.length
    );
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: item.name, url: shareUrl });
        return;
      } catch {
        // user cancelled share
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const waMessage = isCake
    ? [
        `Hi ${SITE_CONFIG.brandName}, I would like to order "${item.name}" (${item.sku}) in ${city}.`,
        `Size: ${selectedWeight.label} (${formatPrice(displayPrice)})`,
        `Sponge preference: ${eggless ? 'Eggless' : 'Classic'}`,
        inscription.trim() ? `Inscription note: "${inscription.trim()}"` : null,
        'Please confirm availability and next steps.',
      ]
        .filter(Boolean)
        .join('\n')
    : `Hi ${SITE_CONFIG.brandName}, I would like to book the "${item.name}" decoration package (${item.sku}, ${formatPrice(displayPrice)}) in ${city}. Please share date availability.`;

  const parentLabel = isCake ? 'Cakes' : 'Decorations';
  const parentPath = isCake ? '/cakes' : '/decorations';
  const bookHref = buildHref('/contact', {
    subject: isCake
      ? `${item.name} (${item.sku}) - ${selectedWeight.label}${eggless ? ' · Eggless' : ''}`
      : `${item.name} (${item.sku}) · ${city}`,
    type: isCake ? 'Custom Cake Order' : item.category,
  });

  return (
    <div className="pdp-page">
      <div className="pdp-container">
        <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
          <a href={buildHref('/')}>Home</a>
          <ChevronRight size={13} aria-hidden="true" />
          <a href={buildHref(parentPath)}>{parentLabel}</a>
          <ChevronRight size={13} aria-hidden="true" />
          <span>{item.name}</span>
        </nav>

        <section className="pdp-grid">
          {/* Left: Vertical Thumbnail Rail + Main Gallery */}
          <div className="pdp-gallery-wrap">
            {gallery.length > 1 && (
              <div
                className="pdp-thumb-rail"
                role="group"
                aria-label="Design gallery thumbnails"
              >
                {gallery.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    className={`pdp-thumb-btn${activeImageIdx === idx ? ' active' : ''}`}
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    aria-pressed={activeImageIdx === idx}
                  >
                    <img src={src} alt={`${item.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}

            <div className="pdp-main-frame">
              <img
                src={gallery[activeImageIdx]}
                alt={item.name}
                className="pdp-main-img"
              />

              <div className="pdp-top-actions">
                <button
                  type="button"
                  className="pdp-circle-btn"
                  onClick={handleShare}
                  aria-label="Share this design"
                  title={copied ? 'Link copied' : 'Share'}
                >
                  {copied ? <Check size={17} /> : <Share2 size={17} />}
                </button>
                <button
                  type="button"
                  className={`pdp-circle-btn${isSaved ? ' saved' : ''}`}
                  onClick={() => onToggleSave(item.id)}
                  aria-pressed={isSaved}
                  aria-label={isSaved ? 'Remove from saved' : 'Save design'}
                >
                  <Heart
                    size={17}
                    fill={isSaved ? '#b91c52' : 'none'}
                    color={isSaved ? '#b91c52' : 'currentColor'}
                  />
                </button>
              </div>

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    className="pdp-arrow-btn prev"
                    onClick={() => stepImage(-1)}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={19} />
                  </button>
                  <button
                    type="button"
                    className="pdp-arrow-btn next"
                    onClick={() => stepImage(1)}
                    aria-label="Next photo"
                  >
                    <ChevronRight size={19} />
                  </button>
                </>
              )}

              <button
                type="button"
                className="pdp-counter-pill"
                onClick={() => setLightboxOpen(true)}
                aria-label="Expand photo fullscreen"
              >
                <Maximize2 size={13} aria-hidden="true" />
                <span>
                  {activeImageIdx + 1}/{gallery.length}
                </span>
              </button>

              <button
                type="button"
                className="pdp-similar-pill"
                onClick={() => scrollToSection('similar-designs')}
              >
                <Sparkles size={13} aria-hidden="true" />
                Similar
              </button>
            </div>
          </div>

          {/* Right: Purchase & Booking Panel */}
          <div className="pdp-info-col">
            <h1 className="pdp-title">{item.name}</h1>

            <div className="pdp-meta-sub">
              <span>{item.badgeLabel || item.category}</span>
              <span aria-hidden="true">·</span>
              <span className="mono">{item.sku}</span>
            </div>

            <div className="pdp-price-block">
              <div className="pdp-price-row">
                <strong className="pdp-price">{formatPrice(displayPrice)}</strong>
                {item.compareAtPrice && item.compareAtPrice > displayPrice && (
                  <>
                    <del className="pdp-old-price">
                      {formatPrice(item.compareAtPrice)}
                    </del>
                    <span className="pdp-discount-badge">
                      {Math.round(
                        ((item.compareAtPrice - displayPrice) /
                          item.compareAtPrice) *
                          100
                      )}
                      % OFF
                    </span>
                  </>
                )}
              </div>
              <p className="pdp-price-caption">
                {isCake
                  ? selectedWeight.label
                  : 'Starting estimate · Setup and delivery details confirmed on booking'}
              </p>
              <p className="body-sm" role="note">
                This listing uses an illustrative design reference. The displayed
                amount is indicative; confirm the final design, availability,
                inclusions, and price with the studio before ordering.
              </p>
            </div>

            {/* Honest combo/pairing ticket matching reference coupon card style */}
            <div className="pdp-offer-ticket">
              <div className="pdp-offer-main">
                <span className="pdp-offer-icon" aria-hidden="true">
                  <Tag size={15} />
                </span>
                <div>
                  <strong>
                    {isCake
                      ? 'Pair with a matching balloon setup'
                      : 'Custom colours & matching cake available'}
                  </strong>
                  <span>
                    {isCake
                      ? 'Tinted buttercream matched to your event backdrop'
                      : 'Ask our stylist to bundle decor and cake in one slot'}
                  </span>
                </div>
              </div>
              {pairing ? (
                <a
                  href={buildHref(`/item/${pairing.kind}/${pairing.slug}`)}
                  className="pdp-offer-action"
                >
                  View pairing
                </a>
              ) : (
                <a
                  href={buildWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="pdp-offer-action"
                >
                  Ask offer
                </a>
              )}
            </div>

            {/* Service timing row */}
            <div className="pdp-service-row">
              <div className="pdp-service-item">
                <Clock3 size={18} className="pdp-service-icon" aria-hidden="true" />
                <div>
                  <small>{isCake ? 'Lead time' : 'Setup time'}</small>
                  <strong>{isCake ? item.leadTime : item.setupTime}</strong>
                </div>
              </div>

              <a href={bookHref} className="pdp-service-item pdp-service-link">
                <ShieldCheck
                  size={18}
                  className="pdp-service-icon"
                  aria-hidden="true"
                />
                <div>
                  <small>
                    How to book <ChevronRight size={12} aria-hidden="true" />
                  </small>
                  <strong>Choose date in form</strong>
                </div>
              </a>
            </div>

            {/* City selection card */}
            <button
              type="button"
              className="pdp-city-card"
              onClick={onOpenCityModal}
            >
              <span className="pdp-city-badge" aria-hidden="true">
                <MapPin size={18} />
              </span>
              <div className="pdp-city-text">
                <strong>
                  {city ? `Decorating in ${city}` : 'Choose your city'}
                </strong>
                <span>Check availability and local pricing</span>
              </div>
              <span className="pdp-city-select">
                Select <ChevronRight size={14} aria-hidden="true" />
              </span>
            </button>

            {/* Cake customization controls */}
            {isCake && (
              <div className="pdp-cake-options">
                <div className="option-group">
                  <span className="option-label">Choose Cake Weight &amp; Tier</span>
                  <div className="filter-chips" style={{ marginBottom: 0 }}>
                    {item.weights.map((opt, idx) => (
                      <button
                        key={opt.label}
                        type="button"
                        className={`chip${weightIdx === idx ? ' active' : ''}`}
                        onClick={() => setWeightIdx(idx)}
                        aria-pressed={weightIdx === idx}
                      >
                        {opt.label.split(' (')[0]} · {formatPrice(opt.price)}
                      </button>
                    ))}
                  </div>
                </div>

                {item.egglessAvailable && (
                  <label className="toggle-check">
                    <input
                      type="checkbox"
                      checked={eggless}
                      onChange={(e) => setEggless(e.target.checked)}
                    />
                    Prepare with eggless sponge formulation
                  </label>
                )}

                <div className="field">
                  <label htmlFor="cake-inscription">
                    Optional Cake Board Inscription
                  </label>
                  <input
                    id="cake-inscription"
                    type="text"
                    maxLength={45}
                    value={inscription}
                    onChange={(e) => setInscription(e.target.value)}
                    placeholder="e.g., Happy Birthday Riya"
                  />
                </div>
              </div>
            )}

            {/* Primary CTA row */}
            <div className="pdp-cta-row">
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noreferrer"
                className="pdp-chat-btn"
              >
                <MessageCircle size={17} aria-hidden="true" />
                Chat
              </a>

              <a href={bookHref} className="pdp-book-btn">
                Book now <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>

            {/* Inclusions section */}
            <div className="pdp-inclusions">
              <div className="pdp-inclusions-head">
                <Package size={18} className="pdp-berry-icon" aria-hidden="true" />
                <h2>{isCake ? 'Cake Details' : 'Inclusions'}</h2>
              </div>

              <p className="pdp-desc">{item.fullDesc}</p>

              {isCake ? (
                <div className="pdp-specs-grid">
                  <div className="spec-item">
                    <strong>Flavour Notes</strong>
                    <span>{item.flavourProfile}</span>
                  </div>
                  <div className="spec-item">
                    <strong>Finish</strong>
                    <span>{item.finish}</span>
                  </div>
                  <div className="spec-item">
                    <strong>Storage</strong>
                    <span>{item.storage}</span>
                  </div>
                  <div className="spec-item">
                    <strong>Allergens</strong>
                    <span>{item.allergens}</span>
                  </div>
                </div>
              ) : (
                <>
                  <ul className="inclusion-list">
                    {item.inclusions.map((inc) => (
                      <li key={inc}>
                        <Check size={15} aria-hidden="true" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pdp-specs-grid">
                    <div className="spec-item">
                      <strong>Colour Palette</strong>
                      <span>{item.palette}</span>
                    </div>
                    <div className="spec-item">
                      <strong>Dimensions</strong>
                      <span>{item.dimensions}</span>
                    </div>
                    <div className="spec-item">
                      <strong>Best Suited For</strong>
                      <span>{item.suitability}</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Similar Designs */}
        <section id="similar-designs" className="pdp-similar-section">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">You May Also Like</span>
              <h2 className="headline-lg">
                {isCake ? 'Similar Celebration Cakes' : 'Similar Designs'}
              </h2>
            </div>
            <a href={buildHref(parentPath)} className="section-link">
              View all {parentLabel.toLowerCase()} <ArrowRight size={15} />
            </a>
          </div>

          <div className="grid-4 marketplace-product-grid">
            {related.map((entry) => (
              <ProductCard
                key={entry.id}
                item={entry}
                isSaved={savedIds.includes(entry.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </section>
      </div>

      {lightboxOpen && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={item.name}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen image"
            >
              <X size={18} />
            </button>

            <div className="lightbox-image-wrap">
              <img src={gallery[activeImageIdx]} alt={item.name} />
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox-nav prev"
                    onClick={() => stepImage(-1)}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="lightbox-nav next"
                    onClick={() => stepImage(1)}
                    aria-label="Next photo"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <div className="lightbox-footer">
              <div>
                <span className="eyebrow">{item.badgeLabel || item.category}</span>
                <h3>{item.name}</h3>
              </div>
              <span className="mono">
                {activeImageIdx + 1} / {gallery.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
