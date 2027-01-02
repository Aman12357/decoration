import React, { useEffect, useState } from 'react';
import {
  ChevronRight,
  Heart,
  Menu,
  MessageCircle,
  Trash2,
  X,
} from 'lucide-react';
import {
  ALL_CATALOG_ITEMS,
  NAV_ITEMS,
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatPrice,
} from '../data/siteData.js';
import { buildHref } from '../lib/router.js';

export default function Layout({
  pathname,
  savedIds,
  onToggleSave,
  onClearSaved,
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shortlistOpen, setShortlistOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setShortlistOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isNavActive = (itemTo) => {
    if (itemTo === '/') return pathname === '/';
    if (itemTo === '/decorations' && pathname.startsWith('/item/decoration')) {
      return true;
    }
    if (itemTo === '/cakes' && pathname.startsWith('/item/cake')) {
      return true;
    }
    return pathname === itemTo || pathname.startsWith(`${itemTo}/`);
  };

  const savedItems = ALL_CATALOG_ITEMS.filter((item) =>
    savedIds.includes(item.id)
  );

  const shortlistWaMessage = savedItems.length
    ? `Hi ${SITE_CONFIG.brandName}, I saved the following items on your website and would love availability & quote details:\n${savedItems
        .map((it) => `- ${it.name} (${it.sku}, ${formatPrice(it.price)})`)
        .join('\n')}`
    : `Hi ${SITE_CONFIG.brandName}, I would like to enquire about a custom celebration setup.`;

  const generalWaUrl = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.brandName}, I would like to enquire about balloon decorations or a custom celebration cake.`
  );

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a href={buildHref('/')} className="brand" aria-label={`${SITE_CONFIG.brandName} Home`}>
            <span className="brand-monogram" aria-hidden="true">
              {SITE_CONFIG.monogram}
            </span>
            <span className="brand-text">
              <span className="brand-name">{SITE_CONFIG.brandName}</span>
              <span className="brand-tagline">{SITE_CONFIG.tagline}</span>
            </span>
          </a>

          <nav className="header-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.to}
                href={buildHref(item.to)}
                className={`nav-link${isNavActive(item.to) ? ' active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            {savedIds.length > 0 && (
              <button
                type="button"
                className="shortlist-btn"
                onClick={() => setShortlistOpen(true)}
                aria-label={`Open shortlist (${savedIds.length} saved)`}
              >
                <Heart size={16} fill="currentColor" />
                <span className="shortlist-count">{savedIds.length}</span>
              </button>
            )}

            <a
              href={generalWaUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp btn-sm header-wa-desktop"
            >
              <MessageCircle size={14} aria-hidden="true" />
              WhatsApp Enquiry
            </a>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="site-main">{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h3>{SITE_CONFIG.brandName}</h3>
              <p>{SITE_CONFIG.footerBlurb}</p>
            </div>

            <div className="footer-col">
              <h4>Quick Navigation</h4>
              <div className="footer-links">
                {NAV_ITEMS.map((item) => (
                  <a key={item.to} href={buildHref(item.to)}>
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-col">
              <h4>Contact Details</h4>
              <div className="footer-links">
                {SITE_CONFIG.phoneHref !== '#' ? <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a> : <span>{SITE_CONFIG.phoneDisplay}</span>}
                {SITE_CONFIG.email.includes('@') ? <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a> : <span>{SITE_CONFIG.email}</span>}
                <span>{SITE_CONFIG.address}</span>
                <span>{SITE_CONFIG.hours}</span>
              </div>
            </div>

            <div className="footer-col">
              <h4>Connect</h4>
              <div className="footer-connect">
                <a href={buildHref('/admin')} className="footer-pill">Studio Admin</a>
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-pill"
                >
                  WhatsApp
                </a>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-pill"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>{SITE_CONFIG.copyright}</span>
            <span>{SITE_CONFIG.footerRight}</span>
          </div>
        </div>
      </footer>

      {mobileOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setMobileOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <div className="brand">
                <span className="brand-monogram" aria-hidden="true">
                  {SITE_CONFIG.monogram}
                </span>
                <span className="brand-text">
                  <span className="brand-name">{SITE_CONFIG.brandName}</span>
                  <span className="brand-tagline">{SITE_CONFIG.tagline}</span>
                </span>
              </div>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="mobile-nav-list" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.to}
                  href={buildHref(item.to)}
                  className={`mobile-nav-link${isNavActive(item.to) ? ' active' : ''}`}
                >
                  {item.label}
                  <ChevronRight size={16} aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {savedIds.length > 0 && (
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setMobileOpen(false);
                    setShortlistOpen(true);
                  }}
                >
                  <Heart size={15} />
                  View Shortlist ({savedIds.length})
                </button>
              )}
              <a
                href={generalWaUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
                style={{ width: '100%' }}
              >
                <MessageCircle size={15} aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      )}

      {shortlistOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setShortlistOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Saved shortlist"
        >
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <div>
                <h2 className="title-lg">Your Shortlist</h2>
                <p className="body-md">
                  {savedItems.length} saved {savedItems.length === 1 ? 'item' : 'items'}
                </p>
              </div>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setShortlistOpen(false)}
                aria-label="Close shortlist"
              >
                <X size={18} />
              </button>
            </div>

            {savedItems.length === 0 ? (
              <div style={{ padding: '24px 0', color: 'var(--ink-muted)' }}>
                Tap the heart icon on any decoration package or cake to save it here and enquire in one message.
              </div>
            ) : (
              <>
                <div className="shortlist-items">
                  {savedItems.map((item) => (
                    <div key={item.id} className="shortlist-row">
                      <img src={item.image} alt={item.name} className="shortlist-thumb" />
                      <div className="shortlist-meta">
                        <a
                          href={buildHref(`/item/${item.kind}/${item.slug}`)}
                          onClick={() => setShortlistOpen(false)}
                        >
                          <h4>{item.name}</h4>
                        </a>
                        <span>
                          {item.kind === 'cake' ? 'Cake' : 'Decoration'} ·{' '}
                          <span className="mono">{formatPrice(item.price)}</span>
                        </span>
                      </div>
                      <button
                        type="button"
                        className="shortlist-remove"
                        onClick={() => onToggleSave(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <a
                    href={buildWhatsAppUrl(shortlistWaMessage)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-whatsapp"
                    style={{ width: '100%' }}
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    Send Shortlist on WhatsApp
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ width: '100%' }}
                    onClick={onClearSaved}
                  >
                    Clear Shortlist
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
