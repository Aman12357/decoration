import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Headphones,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
  Trash2,
  User,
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

const POPULAR_CITIES = [
  'Kanpur',
  'Lucknow',
  'Delhi NCR',
  'Noida',
  'Ghaziabad',
  'Agra',
  'Jaipur',
  'Prayagraj',
  'Varanasi',
];

const SEARCH_HINTS = [
  'Search for baby shower decor',
  'Search for anniversary surprises',
  'Search for birthday balloon arches',
  'Search for custom cakes',
];

const SUBNAV_ITEMS = [
  { label: 'Home', to: '/', hasMenu: false },
  { label: 'Balloon Decoration', to: '/decorations', hasMenu: false },
  { label: 'Birthday', to: '/decorations', params: { category: 'Birthday Decorations' }, hasMenu: true },
  { label: 'Anniversary', to: '/decorations', params: { category: 'Anniversary Decorations' }, hasMenu: true },
  { label: 'Baby & Kids', to: '/decorations', params: { category: 'Baby Shower Decorations' }, hasMenu: true },
  { label: 'Cakes', to: '/cakes', hasMenu: true },
  { label: 'Balloon Decor', to: '/decorations', hasMenu: true },
  { label: 'Gallery', to: '/gallery', hasMenu: false },
];

export default function Layout({
  pathname,
  savedIds,
  onToggleSave,
  onClearSaved,
  city = 'Kanpur',
  onSelectCity = () => {},
  cityModalOpen: controlledCityOpen,
  onSetCityModalOpen,
  searchQuery = '',
  onSearchChange = () => {},
  onSearchSubmit = () => {},
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagMode, setBagMode] = useState('saved');
  const [localCityOpen, setLocalCityOpen] = useState(false);
  const cityModalOpen =
    controlledCityOpen !== undefined ? controlledCityOpen : localCityOpen;
  const setCityModalOpen = onSetCityModalOpen || setLocalCityOpen;
  const [customCity, setCustomCity] = useState('');
  const [hintIndex, setHintIndex] = useState(0);
  const searchInputRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHintIndex((prev) => (prev + 1) % SEARCH_HINTS.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setBagOpen(false);
        setCityModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setCityModalOpen]);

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
    ? `Hi ${SITE_CONFIG.brandName}, I saved the following items for ${city} and would love availability & quote details:\n${savedItems
        .map((it) => `- ${it.name} (${it.sku}, ${formatPrice(it.price)})`)
        .join('\n')}`
    : `Hi ${SITE_CONFIG.brandName}, I would like to enquire about a custom celebration setup in ${city}.`;

  const generalWaUrl = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.brandName}, I would like to enquire about balloon decorations or a custom celebration cake in ${city}.`
  );

  const openBag = (mode) => {
    setBagMode(mode);
    setBagOpen(true);
  };

  const handleCityPick = (selected) => {
    const cleaned = selected.trim();
    if (!cleaned) return;
    onSelectCity(cleaned);
    setCustomCity('');
    setCityModalOpen(false);
  };

  const selectKanpur = () => {
    onSelectCity('Kanpur');
    setCityModalOpen(false);
  };

  const handleSearchFormSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit(searchQuery);
  };

  return (
    <div className="site-shell">
      <header className="site-header bd-header">
        <div className="container bd-header-main">
          <div className="bd-header-row">
            <button
              type="button"
              className="bd-menu-btn bd-mobile-only"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={22} strokeWidth={2} />
            </button>

            <a
              href={buildHref('/')}
              className="bd-brand"
              aria-label={`${SITE_CONFIG.brandName} Home`}
            >
              <span className="bd-brand-name">{SITE_CONFIG.brandName}</span>
              <span className="bd-brand-tagline">{SITE_CONFIG.tagline}</span>
            </a>

            <button
              type="button"
              className="bd-city-btn bd-desktop-city"
              onClick={() => setCityModalOpen(true)}
              aria-label={`Change city (currently ${city || 'Select city'})`}
            >
              <MapPin size={19} className="bd-accent-icon" aria-hidden="true" />
              <span className="bd-city-copy">
                <small>Decorating in</small>
                <strong>{city || 'Select city'}</strong>
              </span>
              <ChevronDown size={14} className="bd-city-chevron" aria-hidden="true" />
            </button>

            <form
              className="bd-search-pill bd-desktop-search"
              onSubmit={handleSearchFormSubmit}
              role="search"
            >
              <Search size={17} className="bd-accent-icon" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={SEARCH_HINTS[hintIndex]}
                aria-label="Search decorations and cakes"
              />
              {searchQuery ? (
                <button
                  type="button"
                  className="bd-search-clear"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              ) : (
                <span className="bd-kbd-group" aria-hidden="true">
                  <kbd>Ctrl</kbd>
                  <kbd>K</kbd>
                </span>
              )}
            </form>

            <div className="bd-utility-actions">
              <a
                href={buildHref('/contact')}
                className="bd-inline-action bd-desktop-only"
                aria-label="Help and contact"
              >
                <Headphones size={19} strokeWidth={1.75} />
                <span>Help</span>
              </a>

              <button
                type="button"
                className="bd-inline-action"
                onClick={() => openBag('saved')}
                aria-label={`Saved items (${savedIds.length})`}
              >
                <span className="bd-icon-wrap">
                  <Heart size={19} strokeWidth={1.75} />
                  {savedIds.length > 0 && (
                    <span className="bd-badge">{savedIds.length}</span>
                  )}
                </span>
                <span className="bd-action-label">Saved</span>
              </button>

              <button
                type="button"
                className="bd-inline-action"
                onClick={() => openBag('cart')}
                aria-label={`Enquiry cart (${savedIds.length})`}
              >
                <span className="bd-icon-wrap">
                  <ShoppingBag size={19} strokeWidth={1.75} />
                  {savedIds.length > 0 && (
                    <span className="bd-badge">{savedIds.length}</span>
                  )}
                </span>
                <span className="bd-action-label">Cart</span>
              </button>

              <a
                href={buildHref('/admin')}
                className="bd-inline-action"
                aria-label="Sign in"
              >
                <span className="bd-icon-wrap">
                  <User size={19} strokeWidth={1.75} />
                </span>
                <span className="bd-action-label">Sign in</span>
              </a>
            </div>
          </div>

          <button
            type="button"
            className="bd-city-btn bd-mobile-city"
            onClick={() => setCityModalOpen(true)}
            aria-label={`Change city (currently ${city || 'Select city'})`}
          >
            <MapPin size={16} className="bd-accent-icon" aria-hidden="true" />
            <span className="bd-city-copy">
              <small>Decorating in</small>
              <strong>{city || 'Select city'}</strong>
            </span>
            <ChevronDown size={13} className="bd-city-chevron" aria-hidden="true" />
          </button>

          <form
            className="bd-search-pill bd-mobile-search"
            onSubmit={handleSearchFormSubmit}
            role="search"
          >
            <Search size={17} className="bd-accent-icon" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={SEARCH_HINTS[hintIndex]}
              aria-label="Search decorations and cakes"
            />
            {searchQuery && (
              <button
                type="button"
                className="bd-search-clear"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </form>
        </div>

        <nav className="bd-subnav" aria-label="Category navigation">
          <div className="container bd-subnav-inner">
            <div className="bd-subnav-links">
              {SUBNAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={buildHref(item.to, item.params)}
                  className="bd-subnav-link"
                >
                  {item.label}
                  {item.hasMenu && <ChevronDown size={13} aria-hidden="true" />}
                </a>
              ))}

              <a
                href={buildHref('/decorations')}
                className={`bd-subnav-link${isNavActive('/decorations') ? ' active' : ''}`}
                onClick={selectKanpur}
                aria-label="View balloon decorations in Kanpur"
              >
                Kanpur
              </a>

              <button
                type="button"
                className="bd-subnav-link bd-subnav-btn"
                onClick={() => setCityModalOpen(true)}
              >
                Cities
                <span className="bd-cities-count">{POPULAR_CITIES.length}</span>
                <ChevronDown size={13} aria-hidden="true" />
              </button>

              <a href={buildHref('/about')} className="bd-subnav-link">
                About Us
              </a>
            </div>

            <a href={buildHref('/contact')} className="bd-subnav-cta">
              Contact Us
            </a>
          </div>
        </nav>
      </header>

      <main className="site-main" id="main-content" tabIndex="-1">{children}</main>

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
                {SITE_CONFIG.phoneHref !== '#' ? (
                  <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a>
                ) : (
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                )}
                {SITE_CONFIG.email.includes('@') ? (
                  <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                ) : (
                  <span>{SITE_CONFIG.email}</span>
                )}
                <span>{SITE_CONFIG.address}</span>
                <span>{SITE_CONFIG.hours}</span>
              </div>
            </div>

            <div className="footer-col">
              <h4>Connect</h4>
              <div className="footer-connect">
                <a href={buildHref('/admin')} className="footer-pill">
                  Studio Admin
                </a>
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
          <div className="drawer-panel bd-nav-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <div className="bd-brand">
                <span className="bd-brand-name">{SITE_CONFIG.brandName}</span>
                <span className="bd-brand-tagline">{SITE_CONFIG.tagline}</span>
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

            <nav className="mobile-nav-list" aria-label="Menu navigation">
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
              <a
                href={buildHref('/decorations')}
                className="mobile-nav-link"
                onClick={() => {
                  selectKanpur();
                  setMobileOpen(false);
                }}
              >
                Kanpur
                <ChevronRight size={16} aria-hidden="true" />
              </a>
              <a
                href={buildHref('/admin')}
                className={`mobile-nav-link${pathname === '/admin' ? ' active' : ''}`}
              >
                Studio Admin / Sign in
                <ChevronRight size={16} aria-hidden="true" />
              </a>
            </nav>

            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                className="btn btn-outline"
                style={{ width: '100%' }}
                onClick={() => {
                  setMobileOpen(false);
                  openBag('saved');
                }}
              >
                <Heart size={15} />
                View Saved ({savedIds.length})
              </button>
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

      {bagOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setBagOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={bagMode === 'cart' ? 'Enquiry cart' : 'Saved items'}
        >
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <div>
                <h2 className="title-lg">
                  {bagMode === 'cart' ? 'Enquiry Cart' : 'Saved Shortlist'}
                </h2>
                <p className="body-md">
                  {savedItems.length} {savedItems.length === 1 ? 'item' : 'items'} · {city}
                </p>
              </div>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setBagOpen(false)}
                aria-label="Close drawer"
              >
                <X size={18} />
              </button>
            </div>

            {savedItems.length === 0 ? (
              <div style={{ padding: '24px 0', color: 'var(--ink-muted)' }}>
                Tap the heart icon on any decoration package or cake to add it here and send one combined WhatsApp enquiry.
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
                          onClick={() => setBagOpen(false)}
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
                    Send Enquiry on WhatsApp
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ width: '100%' }}
                    onClick={onClearSaved}
                  >
                    Clear List
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {cityModalOpen && (
        <div
          className="bd-modal-backdrop"
          onClick={() => setCityModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Select your city"
        >
          <div className="bd-city-modal" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header" style={{ paddingBottom: '12px' }}>
              <div>
                <h2 className="title-lg">Select Your City</h2>
                <p className="body-md">Choose where you&rsquo;re planning your celebration.</p>
              </div>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setCityModalOpen(false)}
                aria-label="Close city selector"
              >
                <X size={18} />
              </button>
            </div>

            <div className="bd-city-grid">
              {POPULAR_CITIES.map((name) => (
                <button
                  key={name}
                  type="button"
                  className={`bd-city-chip${city === name ? ' active' : ''}`}
                  onClick={() => handleCityPick(name)}
                >
                  <MapPin size={14} aria-hidden="true" />
                  {name}
                </button>
              ))}
            </div>

            <form
              className="bd-city-custom"
              onSubmit={(e) => {
                e.preventDefault();
                handleCityPick(customCity);
              }}
            >
              <input
                type="text"
                value={customCity}
                onChange={(e) => setCustomCity(e.target.value)}
                placeholder="Or enter another city..."
                aria-label="Enter custom city name"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Apply
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
