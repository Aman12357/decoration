import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteData.js';
import { buildHref } from '../lib/router.js';

function ThemeArtwork({ id }) {
  switch (id) {
    case 'baby-shark':
      return (
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="24" cy="24" r="3.5" fill="#7BD3F6" opacity="0.7" />
          <circle cx="58" cy="22" r="2.5" fill="#4BA3E3" opacity="0.65" />
          <circle cx="30" cy="16" r="2" fill="#9EE2FA" opacity="0.8" />
          <path d="M18 48c0-13 9-23 22-23s22 10 22 23H18z" fill="#2A9DF4" />
          <path d="M35 26l6-12 7 13z" fill="#187BCD" />
          <path d="M24 48c3-7 9-11 16-11s13 4 16 11H24z" fill="#FFFDF9" />
          <circle cx="33" cy="34" r="2.5" fill="#1B2A41" />
          <circle cx="47" cy="34" r="2.5" fill="#1B2A41" />
          <path d="M12 52c6-4 12 4 18 0s12 4 18 0 12 4 18 0v10H12z" fill="#67C6F3" opacity="0.85" />
          <path d="M12 58c6-3 12 3 18 0s12 3 18 0 12 3 18 0v6H12z" fill="#329FE8" opacity="0.75" />
        </svg>
      );
    case 'barbie':
      return (
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <path d="M40 16l4 10 10 1-8 7 2 10-8-5-8 5 2-10-8-7 10-1z" fill="#FF4D94" />
          <path d="M20 52c0-7 8-12 20 0-12 12-20 7-20 0z" fill="#FF7AB0" />
          <path d="M60 52c0-7-8-12-20 0 12 12 20 7 20 0z" fill="#FF2E82" />
          <circle cx="40" cy="52" r="5" fill="#E01D6E" />
          <path d="M35 55l-7 13 9-4 3 4z" fill="#FF7AB0" />
          <path d="M45 55l7 13-9-4-3 4z" fill="#FF2E82" />
          <path d="M60 22l1.5 3.5L65 27l-3.5 1.5L60 32l-1.5-3.5L55 27l3.5-1.5z" fill="#FFC93C" />
          <path d="M20 26l1 2.5L23.5 29.5 21 30.5 20 33l-1-2.5-2.5-1 2.5-1z" fill="#FFC93C" />
        </svg>
      );
    case 'boss-baby':
      return (
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <rect x="20" y="34" width="40" height="28" rx="6" fill="#1F2937" />
          <path d="M31 34v-4a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4" fill="none" stroke="#1F2937" strokeWidth="4" />
          <rect x="20" y="45" width="40" height="3" fill="#E5E7EB" opacity="0.25" />
          <rect x="36" y="43" width="8" height="7" rx="1.5" fill="#F4C542" />
          <path d="M26 20c0-4 7-7 14 0-7 7-14 4-14 0z" fill="#374151" />
          <path d="M54 20c0-4-7-7-14 0 7 7 14 4 14 0z" fill="#111827" />
          <circle cx="40" cy="20" r="3.5" fill="#F4C542" />
        </svg>
      );
    case 'cocomelon':
      return (
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <ellipse cx="40" cy="44" rx="22" ry="19" fill="#5CB85C" />
          <path d="M29 27c-3 10-3 24 0 34" stroke="#2D7A32" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M40 25v38" stroke="#2D7A32" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M51 27c3 10 3 24 0 34" stroke="#2D7A32" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M25 46a15 12 0 0 0 30 0z" fill="#FF5A6E" />
          <circle cx="33" cy="50" r="1.5" fill="#1F2937" />
          <circle cx="40" cy="52" r="1.5" fill="#1F2937" />
          <circle cx="47" cy="50" r="1.5" fill="#1F2937" />
          <circle cx="32" cy="39" r="2.2" fill="#1F2937" />
          <circle cx="48" cy="39" r="2.2" fill="#1F2937" />
          <path d="M58 18v12a3.5 3.5 0 1 1-2-3.2V21l9-2v9a3.5 3.5 0 1 1-2-3.2V21.5z" fill="#FF5A6E" />
          <circle cx="23" cy="22" r="4" fill="#E63946" />
          <circle cx="23" cy="22" r="1.2" fill="#1F2937" />
        </svg>
      );
    case 'frozen':
      return (
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <g stroke="#56B4E9" strokeWidth="3.2" strokeLinecap="round">
            <line x1="40" y1="14" x2="40" y2="66" />
            <line x1="17" y1="27" x2="63" y2="53" />
            <line x1="63" y1="27" x2="17" y2="53" />
          </g>
          <g stroke="#9BE0FF" strokeWidth="2.5" strokeLinecap="round" fill="none">
            <path d="M35 22l5 5 5-5" />
            <path d="M35 58l5-5 5 5" />
            <path d="M22 36l6-2-2-6" />
            <path d="M58 44l-6 2 2 6" />
            <path d="M58 36l-6-2 2-6" />
            <path d="M22 44l6 2-2 6" />
          </g>
          <polygon points="40,32 47,40 40,48 33,40" fill="#DDF4FF" stroke="#3B9AD9" strokeWidth="2" />
        </svg>
      );
    case 'jungle':
      return (
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="22" fill="#DFF3D8" />
          <path d="M18 52c4-18 14-26 22-26-4 14-12 22-22 26z" fill="#3B8C45" />
          <path d="M62 52c-4-18-14-26-22-26 4 14 12 22 22 26z" fill="#52A858" />
          <circle cx="40" cy="42" r="14" fill="#F2AE3D" />
          <circle cx="40" cy="43" r="10" fill="#F9CF6B" />
          <circle cx="33" cy="34" r="3.5" fill="#F9CF6B" />
          <circle cx="47" cy="34" r="3.5" fill="#F9CF6B" />
          <circle cx="36" cy="42" r="1.8" fill="#3D2B1F" />
          <circle cx="44" cy="42" r="1.8" fill="#3D2B1F" />
          <path d="M38 46h4l-2 2.5z" fill="#3D2B1F" />
          <path d="M24 62h32" stroke="#2D7A32" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'mermaid':
      return (
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <path d="M40 58c-16-6-22-18-20-28 5 0 9 3 10 6 2-5 6-8 10-8s8 3 10 8c1-3 5-6 10-6 2 10-4 22-20 28z" fill="#46C2B5" />
          <path d="M40 58V28M40 58L29 36M40 58l11-22M40 58l-16-14M40 58l16-14" stroke="#E4FBF7" strokeWidth="2" strokeLinecap="round" />
          <circle cx="40" cy="49" r="7" fill="#FFFDF9" stroke="#F0D9C8" strokeWidth="1.5" />
          <path d="M58 22l2 5 5 .5-3.8 3.2 1.2 5-4.4-2.7-4.4 2.7 1.2-5-3.8-3.2 5-.5z" fill="#FF857A" />
        </svg>
      );
    case 'mickey-minnie':
      return (
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="26" cy="28" r="10" fill="#231F20" />
          <circle cx="54" cy="28" r="10" fill="#231F20" />
          <circle cx="40" cy="46" r="17" fill="#231F20" />
          <path d="M25 25c0-6 7-10 15 0-8 10-15 6-15 0z" fill="#E63946" />
          <path d="M55 25c0-6-7-10-15 0 8 10 15 6 15 0z" fill="#D62839" />
          <circle cx="40" cy="25" r="4" fill="#B51726" />
          <circle cx="31" cy="23" r="1.6" fill="#FFFFFF" />
          <circle cx="49" cy="27" r="1.6" fill="#FFFFFF" />
          <circle cx="48" cy="21" r="1.3" fill="#FFFFFF" />
          <circle cx="33" cy="28" r="1.3" fill="#FFFFFF" />
          <path d="M31 46c0 5 4 9 9 9s9-4 9-9" fill="none" stroke="#FDE8D7" strokeWidth="2.5" opacity="0.9" />
        </svg>
      );
    case 'princess':
      return (
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <path d="M16 54l4-26 12 12 8-18 8 18 12-12 4 26z" fill="#F4C542" stroke="#D99B1E" strokeWidth="2" strokeLinejoin="round" />
          <rect x="16" y="54" width="48" height="7" rx="3.5" fill="#E5A922" />
          <circle cx="40" cy="44" r="4.5" fill="#FF6B9D" />
          <circle cx="27" cy="47" r="3" fill="#FF9EC2" />
          <circle cx="53" cy="47" r="3" fill="#FF9EC2" />
          <circle cx="20" cy="26" r="3" fill="#FFE082" />
          <circle cx="40" cy="19" r="3.5" fill="#FFE082" />
          <circle cx="60" cy="26" r="3" fill="#FFE082" />
        </svg>
      );
    case 'sports':
      return (
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <rect x="18" y="34" width="9" height="28" rx="3" transform="rotate(-38 22 48)" fill="#E3B375" stroke="#B5803E" strokeWidth="1.5" />
          <rect x="18" y="16" width="5" height="16" rx="2" transform="rotate(-38 20 24)" fill="#2563EB" />
          <circle cx="51" cy="43" r="14" fill="#DC2626" />
          <path d="M40 36c6 4 10 10 11 19" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeDasharray="3 2.5" />
          <path d="M46 31c6 4 11 10 12 19" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeDasharray="3 2.5" />
          <path d="M56 16l2 4.5 4.8.4-3.6 3.2 1.1 4.8-4.3-2.5-4.3 2.5 1.1-4.8-3.6-3.2 4.8-.4z" fill="#F4C542" />
        </svg>
      );
    case 'superhero':
      return (
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <path d="M40 14L62 23v18c0 14-9 22-22 28-13-6-22-14-22-28V23z" fill="#2563EB" stroke="#1D4ED8" strokeWidth="2.5" />
          <path d="M40 20L56 27v13c0 11-7 17-16 22-9-5-16-11-16-22V27z" fill="#E63946" />
          <path d="M42 26l-10 15h8l-3 15 12-17h-8z" fill="#FFD166" />
        </svg>
      );
    case 'unicorn':
    default:
      return (
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <path d="M16 54a24 24 0 0 1 48 0" fill="none" stroke="#FF8CB4" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M22 54a18 18 0 0 1 36 0" fill="none" stroke="#FFD166" strokeWidth="5" strokeLinecap="round" />
          <path d="M28 54a12 12 0 0 1 24 0" fill="none" stroke="#7AD7C9" strokeWidth="5" strokeLinecap="round" />
          <polygon points="40,12 46,31 34,31" fill="#F4C542" />
          <line x1="36" y1="24" x2="44" y2="21" stroke="#FFFDF9" strokeWidth="2" />
          <circle cx="20" cy="56" r="7" fill="#FFFFFF" />
          <circle cx="27" cy="58" r="6" fill="#FFFFFF" />
          <circle cx="60" cy="56" r="7" fill="#FFFFFF" />
          <circle cx="53" cy="58" r="6" fill="#FFFFFF" />
        </svg>
      );
  }
}

export const PARTY_THEMES = [
  { id: 'baby-shark', label: 'Baby Shark', desc: 'Ocean-blue balloon garlands, wave backdrops & cheerful aquatic accents.' },
  { id: 'barbie', label: 'Barbie', desc: 'Pink shimmer wall, star cutouts, bow accents & blush organic arch.' },
  { id: 'boss-baby', label: 'Boss Baby', desc: 'Midnight blue, crisp white & gold balloon ring with bow-tie accents.' },
  { id: 'cocomelon', label: 'Cocomelon', desc: 'Playful lime green, pastel yellow & bright melon-toned kids arch.' },
  { id: 'frozen', label: 'Frozen', desc: 'Ice blue, snowflake silver & pearl white fairy-lit backdrop setup.' },
  { id: 'jungle', label: 'Jungle', desc: 'Safari greens, warm gold balloons, tropical leaves & animal cutouts.' },
  { id: 'mermaid', label: 'Mermaid', desc: 'Pastel teal, lavender & pearlescent shell balloon installation.' },
  { id: 'mickey-minnie', label: 'Mickey Minnie', desc: 'Classic red, black, ivory & polka-dot bow celebration backdrop.' },
  { id: 'princess', label: 'Princess', desc: 'Soft blush, champagne gold & glowing tiara balloon arch.' },
  { id: 'sports', label: 'Sports', desc: 'Cricket & team-colour balloon arches, pennant flags & trophy props.' },
  { id: 'superhero', label: 'Superhero', desc: 'Bold red, royal blue & yellow comic-style balloon ring setup.' },
  { id: 'unicorn', label: 'Unicorn', desc: 'Pastel rainbow arch, shimmering clouds & golden horn centerpiece.' },
];

export default function ShopByTheme({ lowestPriceLabel = '₹2,499' }) {
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [expanded, setExpanded] = useState(false);

  const scrollToHowToBook = () => {
    const el = document.getElementById('how-to-book');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="theme-section" aria-labelledby="kids-theme-heading">
      <div className="theme-intro">
        <h2 id="kids-theme-heading" className="theme-title-main">
          Kids Theme 1st Birthday Decoration
        </h2>
        <div className="theme-meta-links">
          <span>From <strong>{lowestPriceLabel}</strong></span>
          <button type="button" onClick={scrollToHowToBook}>How to book</button>
          <a href={buildHref('/about')}>Guide</a>
          <a href={buildHref('/contact')}>FAQs</a>
          <a href={buildHref('/about')} className="theme-about-link">
            About <ChevronDown size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="theme-heading-row">
        <h3 className="theme-heading">
          Shop by theme
          <svg
            className="theme-burst"
            viewBox="0 0 28 24"
            aria-hidden="true"
            fill="none"
          >
            <path d="M4 12L10 3" stroke="#C94A77" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M10 15L21 9" stroke="#C94A77" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M12 20L24 19" stroke="#C94A77" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </h3>
        <button
          type="button"
          className="theme-view-all"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
        >
          {expanded ? 'Show less' : `View all ${PARTY_THEMES.length}`}
          {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
      </div>

      <div
        className={`theme-strip${expanded ? ' theme-strip-expanded' : ''}`}
        role="list"
        aria-label="Party decoration themes"
      >
        {PARTY_THEMES.map((theme) => {
          const isSelected = selectedTheme?.id === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              role="listitem"
              className={`theme-card${isSelected ? ' active' : ''}`}
              onClick={() => setSelectedTheme(isSelected ? null : theme)}
              aria-pressed={isSelected}
            >
              <span className="theme-circle">
                <ThemeArtwork id={theme.id} />
              </span>
              <span className="theme-label">{theme.label}</span>
            </button>
          );
        })}
      </div>

      {selectedTheme && (
        <div className="theme-detail-bar" role="region" aria-label={`${selectedTheme.label} theme enquiry`}>
          <div>
            <strong>{selectedTheme.label} Theme Decoration</strong>
            <span>{selectedTheme.desc}</span>
          </div>
          <div className="theme-detail-actions">
            <a
              href={buildWhatsAppUrl(
                `Hi ${SITE_CONFIG.brandName}, I am interested in a "${selectedTheme.label}" theme balloon decoration in Kanpur. Please share setup designs and pricing.`
              )}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <MessageCircle size={14} aria-hidden="true" />
              Enquire for {selectedTheme.label}
            </a>
            <button
              type="button"
              className="theme-clear-btn"
              onClick={() => setSelectedTheme(null)}
              aria-label="Clear selected theme"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
