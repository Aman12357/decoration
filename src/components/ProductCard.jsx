import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl, formatPrice } from '../data/siteData.js';
import { useRouter } from '../lib/router.js';

export default function ProductCard({
  item,
  isSaved,
  onToggleSave,
  showCakeMeta = false,
  actionLabelOverride,
}) {
  const { navigate } = useRouter();
  const isCake = item.kind === 'cake';
  const openDetails = () => navigate(detailPath);
  const detailPath = `/item/${item.kind}/${item.slug}`;
  const actionLabel = actionLabelOverride || (isCake ? 'Order' : 'Enquire');
  const waMessage = isCake
    ? `Hi ${SITE_CONFIG.brandName}, I would like to order the "${item.name}" cake (${item.sku}, starting at ${formatPrice(item.price)}). Please share availability.`
    : `Hi ${SITE_CONFIG.brandName}, I am interested in the "${item.name}" decoration package (${item.sku}, ${formatPrice(item.price)}). Please share availability and booking details.`;

  return (
    <article className="product-card">
      <div className="product-media">
        <a
          href={`#${detailPath}`}
          onClick={(event) => { event.preventDefault(); openDetails(); }}
          className="product-media-link"
          aria-label={`View details for ${item.name}`}
        >
          <img src={item.image} alt={item.name} decoding="async" />
        </a>
        {item.tag && <span className="product-tag">{item.tag}</span>}
        <button
          type="button"
          className={`save-heart-btn${isSaved ? ' saved' : ''}`}
          onClick={() => onToggleSave(item.id)}
          aria-label={
            isSaved
              ? `Remove ${item.name} from shortlist`
              : `Save ${item.name} to shortlist`
          }
          aria-pressed={isSaved}
        >
          <Heart size={15} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="product-body">
        <div className="product-meta-top">
          <span className="product-category">{item.badgeLabel || item.category}</span>
          <span className="product-price">{formatPrice(item.price)}</span>
        </div>

        <a href={`#${detailPath}`} onClick={(event) => { event.preventDefault(); openDetails(); }} className="product-title">
          {item.name}
        </a>

        {showCakeMeta && isCake ? (
          <div className="product-specs-mini">
            <div>
              <strong>Flavour:</strong> {item.flavourShort}
            </div>
            <div>
              <strong>Weight / Size:</strong> {item.weightShort}
            </div>
          </div>
        ) : (
          <p className="product-desc">{item.shortDesc}</p>
        )}

        <div className="product-card-divider" aria-hidden="true" />

        <div className="product-actions">
          <button type="button" onClick={openDetails} className="btn btn-outline btn-sm">
            View Details
          </button>
          <a
            href={buildWhatsAppUrl(waMessage)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp btn-sm"
          >
            <MessageCircle size={14} aria-hidden="true" />
            {actionLabel}
          </a>
        </div>
      </div>
    </article>
  );
}
