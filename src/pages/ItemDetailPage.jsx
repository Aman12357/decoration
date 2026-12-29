import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  MessageCircle,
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
import Breadcrumb from '../components/Breadcrumb.jsx';
import ProductCard from '../components/ProductCard.jsx';
import CtaBanner from '../components/CtaBanner.jsx';

export default function ItemDetailPage({ kind, slug, savedIds, onToggleSave }) {
  const item = findCatalogItem(kind, slug);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [weightIdx, setWeightIdx] = useState(0);
  const [eggless, setEggless] = useState(false);
  const [inscription, setInscription] = useState('');

  useEffect(() => {
    setActiveImageIdx(0);
    setWeightIdx(item?.defaultWeightIndex ?? 0);
    setEggless(false);
    setInscription('');
  }, [kind, slug, item?.defaultWeightIndex]);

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
  const gallery = item.gallery && item.gallery.length ? item.gallery : [item.image];
  const isSaved = savedIds.includes(item.id);
  const selectedWeight = isCake ? item.weights[weightIdx] || item.weights[0] : null;
  const displayPrice = isCake ? selectedWeight.price : item.price;

  const pairing = isCake
    ? DECORATION_PACKAGES.find((d) => d.slug === item.pairWithDecorSlug)
    : CAKES.find((c) => c.slug === item.pairWithCakeSlug);

  const related = (isCake ? CAKES : DECORATION_PACKAGES)
    .filter((entry) => entry.id !== item.id)
    .slice(0, 3);

  const waMessage = isCake
    ? [
        `Hi ${SITE_CONFIG.brandName}, I would like to order "${item.name}" (${item.sku}).`,
        `Size: ${selectedWeight.label} (${formatPrice(displayPrice)})`,
        `Sponge preference: ${eggless ? 'Eggless' : 'Classic'}`,
        inscription.trim() ? `Inscription note: "${inscription.trim()}"` : null,
        'Please confirm availability and next steps.',
      ]
        .filter(Boolean)
        .join('\n')
    : `Hi ${SITE_CONFIG.brandName}, I would like to enquire about the "${item.name}" decoration package (${item.sku}, ${formatPrice(displayPrice)}). Please share availability for my celebration date.`;

  const parentLabel = isCake ? 'Cakes' : 'Decorations';
  const parentPath = isCake ? '/cakes' : '/decorations';

  return (
    <>
      <div className="container">
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: parentLabel, to: parentPath },
            { label: item.name },
          ]}
        />

        <div style={{ marginTop: '14px' }}>
          <a href={buildHref(parentPath)} className="section-link">
            <ArrowLeft size={14} aria-hidden="true" />
            Back to {parentLabel}
          </a>
        </div>

        <section className="detail-grid">
          <div className="detail-gallery">
            <div className="detail-main-img">
              <img src={gallery[activeImageIdx]} alt={item.name} />
            </div>

            {gallery.length > 1 && (
              <div className="detail-thumbs" role="group" aria-label="Product gallery">
                {gallery.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    className={`detail-thumb-btn${activeImageIdx === idx ? ' active' : ''}`}
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    aria-pressed={activeImageIdx === idx}
                  >
                    <img src={src} alt={`${item.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="detail-info">
            <div className="detail-meta-row">
              <span className="eyebrow">{item.badgeLabel || item.category}</span>
              <span className="sku-badge">{item.sku}</span>
            </div>

            <h1 className="display-md">{item.name}</h1>

            <div className="detail-price">
              {formatPrice(displayPrice)}
              <span className="detail-price-note">
                {isCake ? selectedWeight.label : 'Complete on-site setup'}
              </span>
            </div>

            <p className="body-lg">{item.fullDesc}</p>

            {isCake ? (
              <div className="detail-specs-card">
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

                <div className="spec-row" style={{ paddingTop: '6px' }}>
                  <div className="spec-item">
                    <strong>Flavour Notes</strong>
                    <span>{item.flavourProfile}</span>
                  </div>
                  <div className="spec-item">
                    <strong>Lead Time</strong>
                    <span>{item.leadTime}</span>
                  </div>
                  <div className="spec-item">
                    <strong>Finish</strong>
                    <span>{item.finish}</span>
                  </div>
                  <div className="spec-item">
                    <strong>Allergens</strong>
                    <span>{item.allergens}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="detail-specs-card">
                <div className="spec-row">
                  <div className="spec-item">
                    <strong>Palette</strong>
                    <span>{item.palette}</span>
                  </div>
                  <div className="spec-item">
                    <strong>Dimensions</strong>
                    <span>{item.dimensions}</span>
                  </div>
                  <div className="spec-item">
                    <strong>Setup Window</strong>
                    <span>{item.setupTime}</span>
                  </div>
                  <div className="spec-item">
                    <strong>Best Suited For</strong>
                    <span>{item.suitability}</span>
                  </div>
                </div>

                <div>
                  <span className="option-label" style={{ display: 'block', marginBottom: '10px' }}>
                    What&rsquo;s Included
                  </span>
                  <ul className="inclusion-list">
                    {item.inclusions.map((inc) => (
                      <li key={inc}>
                        <Check size={15} aria-hidden="true" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="detail-actions">
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} aria-hidden="true" />
                {isCake ? 'Order on WhatsApp' : 'Enquire on WhatsApp'}
              </a>

              <a
                href={buildHref('/contact', {
                  subject: `${item.name} (${item.sku})`,
                  type: isCake ? 'Custom Cake Order' : item.category,
                })}
                className="btn btn-outline"
              >
                Custom Request
              </a>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => onToggleSave(item.id)}
                aria-pressed={isSaved}
                aria-label={isSaved ? 'Remove from shortlist' : 'Save to shortlist'}
              >
                <Heart
                  size={15}
                  fill={isSaved ? 'var(--primary)' : 'none'}
                  color={isSaved ? 'var(--primary)' : 'currentColor'}
                />
                {isSaved ? 'Saved' : 'Save'}
              </button>
            </div>

            {pairing && (
              <a
                href={buildHref(`/item/${pairing.kind}/${pairing.slug}`)}
                className="pairing-card"
              >
                <img src={pairing.image} alt={pairing.name} />
                <div style={{ flex: 1 }}>
                  <span className="eyebrow" style={{ fontSize: '10px' }}>
                    {isCake ? 'Pair With Decoration' : 'Pair With Cake'}
                  </span>
                  <strong>{pairing.name}</strong>
                  <span>
                    {formatPrice(pairing.price)} · Coordinated colour palette
                  </span>
                </div>
                <ArrowRight size={16} color="var(--primary)" aria-hidden="true" />
              </a>
            )}
          </div>
        </section>
      </div>

      <section className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">You May Also Like</span>
              <h2 className="headline-lg">
                {isCake ? 'More Celebration Cakes' : 'More Decoration Packages'}
              </h2>
            </div>
            <a href={buildHref(parentPath)} className="section-link">
              View all {parentLabel.toLowerCase()} <ArrowRight size={15} />
            </a>
          </div>

          <div className="grid-3">
            {related.map((entry) => (
              <ProductCard
                key={entry.id}
                item={entry}
                isSaved={savedIds.includes(entry.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
