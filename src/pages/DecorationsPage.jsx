import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownUp,
  Check,
  ChevronDown,
  ChevronRight,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  DECORATION_CATEGORIES,
  DECORATION_PACKAGES,
  formatPrice,
} from '../data/siteData.js';
import { buildHref } from '../lib/router.js';
import ProductCard from '../components/ProductCard.jsx';
import ShopByTheme from '../components/ShopByTheme.jsx';

const STYLE_FILTERS = [
  'All styles',
  'Arch',
  'Simple',
  'U Shape',
  'Ring',
  'Flex',
  'Sequence',
  'Cabana',
];

const EXPLORE_CIRCLES = [
  {
    label: 'Canopy Decorations',
    category: 'Surprise Decorations',
    image: './images/explore/canopy.webp',
  },
  {
    label: 'Room Decoration',
    category: 'Room Decorations',
    image: './images/explore/room.webp',
  },
  {
    label: 'Premium Decor',
    category: 'Custom Event Decorations',
    image: './images/explore/premium.webp',
  },
  {
    label: 'Decoration for Kids',
    category: 'Balloon Backdrops',
    image: './images/explore/kids.webp',
  },
  {
    label: 'Birthday Decoration',
    category: 'Birthday Decorations',
    image: './images/explore/birthday.webp',
  },
  {
    label: 'Baby Shower',
    category: 'Baby Shower Decorations',
    image: './images/explore/baby-shower.webp',
  },
];

export default function DecorationsPage({
  params,
  savedIds = [],
  onToggleSave = () => {},
  city = 'Kanpur',
  externalSearch,
  onSearchChange,
  onOpenCityModal = () => {},
}) {
  const [category, setCategory] = useState('All');
  const [style, setStyle] = useState('All styles');
  const [localSearch, setLocalSearch] = useState('');
  const search = externalSearch !== undefined ? externalSearch : localSearch;
  const setSearch = (val) => {
    if (onSearchChange) onSearchChange(val);
    else setLocalSearch(val);
  };
  const [sort, setSort] = useState('popular');
  const [budgetOnly, setBudgetOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const selected = params?.get?.('category');
    if (selected && DECORATION_CATEGORIES.includes(selected)) {
      setCategory(selected);
    }
  }, [params]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = DECORATION_PACKAGES.filter((item) => {
      const matchesCategory =
        category === 'All' ||
        item.category === category ||
        (category === 'Birthday Decoration' &&
          item.category.includes('Birthday')) ||
        (category === 'Room Decoration' &&
          /room|surprise|anniversary/i.test(item.name));
      const matchesSearch =
        !query ||
        `${item.name} ${item.category} ${item.shortDesc} ${item.palette}`
          .toLowerCase()
          .includes(query);
      const searchable =
        `${item.name} ${item.shortDesc} ${item.category}`.toLowerCase();
      const styleTerms = {
        Arch: /arch/,
        Simple: /simple|basic|minimal/,
        'U Shape': /u.?shape/,
        Ring: /ring/,
        Flex: /flex/,
        Sequence: /sequence|sequin/,
        Cabana: /cabana/,
      };
      const matchesStyle =
        style === 'All styles' ||
        (styleTerms[style]
          ? styleTerms[style].test(searchable)
          : searchable.includes(style.toLowerCase()));
      const matchesBudget = !budgetOnly || item.price <= 3000;
      return matchesCategory && matchesSearch && matchesBudget && matchesStyle;
    });
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    if (sort === 'high') list.sort((a, b) => b.price - a.price);
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [category, search, sort, budgetOnly, style]);

  const lowestPrice = Math.min(...DECORATION_PACKAGES.map((item) => item.price));

  const scrollToHowToBook = () => {
    const el = document.getElementById('how-to-book');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="marketplace-page">
      <div className="marketplace-breadcrumb">
        <a href={buildHref('/')}>Home</a>
        <ChevronRight size={12} aria-hidden="true" />
        <a href={buildHref('/decorations')}>Balloon Decorations</a>
        <ChevronRight size={12} aria-hidden="true" />
        <button type="button" className="marketplace-breadcrumb-city" onClick={onOpenCityModal} aria-label={`Change city, currently ${city}`}>
          {city}
        </button>
      </div>

      <section className="marketplace-intro explore-hero">
        <h1 className="explore-hero-title">
          Balloon &amp; Birthday Decoration in {city}
        </h1>

        <div className="theme-meta-links explore-meta-links">
          <span>
            From <strong>{formatPrice(lowestPrice)}</strong>
          </span>
          <button type="button" onClick={scrollToHowToBook}>
            How to book
          </button>
          <a href={buildHref('/about')}>Guide</a>
          <a href={buildHref('/contact')}>FAQs</a>
          <a href={buildHref('/about')} className="theme-about-link">
            About <ChevronDown size={13} aria-hidden="true" />
          </a>
        </div>

        <div className="explore-more-block">
          <h2 className="theme-heading">
            Explore more
            <svg
              className="theme-burst"
              viewBox="0 0 28 24"
              aria-hidden="true"
              fill="none"
            >
              <path
                d="M4 12L10 3"
                stroke="#C94A77"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M10 15L21 9"
                stroke="#C94A77"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M12 20L24 19"
                stroke="#C94A77"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </h2>

          <div className="explore-circle-row" role="list" aria-label="Explore decoration categories">
            {EXPLORE_CIRCLES.map((item) => {
              const isSelected = category === item.category;
              return (
                <button
                  key={item.label}
                  type="button"
                  role="listitem"
                  className={`explore-circle-card${isSelected ? ' active' : ''}`}
                  onClick={() =>
                    setCategory(isSelected ? 'All' : item.category)
                  }
                  aria-pressed={isSelected}
                >
                  <span className="explore-circle-img">
                    <img src={item.image} alt={item.label} decoding="async" />
                  </span>
                  <span className="explore-circle-label">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="marketplace-catalog">
        <div className="marketplace-section-title">
          <div>
            <span className="marketplace-eyebrow">Find your celebration style</span>
            <h2>Shop by Style</h2>
          </div>
        </div>
        <div className="style-filter-row">
          {STYLE_FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              className={style === item ? 'active' : ''}
              onClick={() => setStyle(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <ShopByTheme lowestPriceLabel={formatPrice(lowestPrice)} />

        <div className="marketplace-products-heading">
          <div>
            <span className="marketplace-eyebrow">Made for your moments</span>
            <h2>Balloon Decorations in {city}</h2>
            <p>{filtered.length} designs available in this catalogue</p>
          </div>
          <div className="marketplace-sort">
            <button
              type="button"
              className="marketplace-filter-button"
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              <SlidersHorizontal size={16} /> Filters
            </button>
            <label>
              <ArrowDownUp size={15} />
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                aria-label="Sort decorations"
              >
                <option value="popular">Popularity</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>
        </div>

        {filtersOpen && (
          <div className="marketplace-filter-panel">
            <div className="marketplace-filter-heading">
              <strong>Filter packages</strong>
              <button
                type="button"
                onClick={() => {
                  setBudgetOnly(false);
                  setCategory('All');
                  setStyle('All styles');
                  setSearch('');
                }}
              >
                <X size={14} /> Clear all
              </button>
            </div>
            <label>
              <input
                type="checkbox"
                checked={budgetOnly}
                onChange={(event) => setBudgetOnly(event.target.checked)}
              />{' '}
              Budget packages (up to ₹3,000)
            </label>
          </div>
        )}

        <div className="marketplace-category-tabs">
          {DECORATION_CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              className={category === item ? 'active' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {filtered.length ? (
          <div className="grid-3 marketplace-product-grid">
            {filtered.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                isSaved={savedIds.includes(item.id)}
                onToggleSave={onToggleSave}
                actionLabelOverride="Enquire"
              />
            ))}
          </div>
        ) : (
          <div className="marketplace-empty">
            <Search size={24} />
            <h3>No designs found</h3>
            <p>Try another search or clear the selected filters.</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCategory('All');
                setBudgetOnly(false);
              }}
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="marketplace-info-row">
          <div>
            <Sparkles size={20} />
            <strong>Thoughtful decoration designs</strong>
            <span>Choose a look that suits your occasion and space.</span>
          </div>
          <div>
            <Check size={20} />
            <strong>Clear starting prices</strong>
            <span>Final quote can be confirmed before you place an order.</span>
          </div>
          <div>
            <MapPin size={20} />
            <strong>{city} service area</strong>
            <span>Share your locality to confirm delivery and setup availability.</span>
          </div>
        </div>
      </section>

      <section className="marketplace-howto" id="how-to-book">
        <div>
          <span className="marketplace-eyebrow">A simple enquiry process</span>
          <h2>How to book your decoration</h2>
          <p>
            Choose a design and send your event details. We will confirm the
            final quote and availability directly.
          </p>
        </div>
        <div className="marketplace-steps">
          <article>
            <b>1</b>
            <strong>Choose a design</strong>
            <span>Compare photos, styles and starting prices.</span>
          </article>
          <article>
            <b>2</b>
            <strong>Share your event details</strong>
            <span>Send your date, time, locality and venue photo.</span>
          </article>
          <article>
            <b>3</b>
            <strong>Confirm your quote</strong>
            <span>Review the inclusions and final price before confirming.</span>
          </article>
        </div>
      </section>
    </div>
  );
}
