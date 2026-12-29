import React, { useMemo, useState, useEffect } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import {
  DECORATION_CATEGORIES,
  DECORATION_PACKAGES,
  formatPrice,
} from '../data/siteData.js';
import Breadcrumb from '../components/Breadcrumb.jsx';
import ProductCard from '../components/ProductCard.jsx';
import CtaBanner from '../components/CtaBanner.jsx';

export default function DecorationsPage({ params, savedIds, onToggleSave }) {
  const initialCategory = params.get('category');
  const validInitial = DECORATION_CATEGORIES.includes(initialCategory)
    ? initialCategory
    : 'All Setups';

  const [category, setCategory] = useState(validInitial);
  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState(300);
  const [sort, setSort] = useState('featured');

  useEffect(() => {
    const paramCat = params.get('category');
    if (paramCat && DECORATION_CATEGORIES.includes(paramCat)) {
      setCategory(paramCat);
    } else if (!paramCat) {
      setCategory('All Setups');
    }
  }, [params]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = DECORATION_PACKAGES.filter((item) => {
      const matchesCat =
        category === 'All Setups' || item.category === category;
      const matchesPrice = item.price <= maxPrice;
      const matchesSearch =
        !query ||
        `${item.name} ${item.category} ${item.shortDesc} ${item.palette}`
          .toLowerCase()
          .includes(query);
      return matchesCat && matchesPrice && matchesSearch;
    });

    if (sort === 'low-high') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sort === 'high-low') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [category, search, maxPrice, sort]);

  const resetFilters = () => {
    setCategory('All Setups');
    setSearch('');
    setMaxPrice(300);
    setSort('featured');
  };

  return (
    <>
      <div className="container">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Decorations' }]} />
        <header className="page-hero">
          <span className="eyebrow">Signature Balloon Setups</span>
          <div className="page-hero-row">
            <div>
              <h1 className="display-md">Decoration Packages</h1>
              <p className="body-lg">
                Thoughtfully proportioned balloon arches, circular ring backdrops,
                and room transformations styled with matte double-stuffed latex and
                wall-safe rigging.
              </p>
            </div>
            <span className="result-count">
              Showing {filtered.length} of {DECORATION_PACKAGES.length} setups
            </span>
          </div>
        </header>
      </div>

      <section className="section-tight">
        <div className="container">
          <div className="filter-chips" role="group" aria-label="Decoration categories">
            {DECORATION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip${category === cat ? ' active' : ''}`}
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="toolbar">
            <label className="search-input-wrap">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search arches, colours, or occasions..."
                aria-label="Search decoration packages"
              />
            </label>

            <label className="range-filter">
              <SlidersHorizontal size={15} aria-hidden="true" />
              <span>
                Up to <strong className="mono">{formatPrice(maxPrice)}</strong>
              </span>
              <input
                type="range"
                min="150"
                max="300"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </label>

            <label className="sort-wrap">
              <span>Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
              </select>
            </label>
          </div>

          {filtered.length > 0 ? (
            <div className="grid-3">
              {filtered.map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  isSaved={savedIds.includes(item.id)}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="icon-badge">
                <Search size={18} />
              </span>
              <h3>No setups match those filters</h3>
              <p>Try widening your price range or choosing a different category.</p>
              <button type="button" className="btn btn-primary" onClick={resetFilters}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        eyebrow="BESPOKE COLOUR PALETTES"
        heading="Need a Custom Size or Room Transformation?"
        description="Send a quick photo of your wall or venue along with your inspiration colours. We will tailor an organic arch or full dessert table to fit cleanly."
        waText="Hi Atelier Fête, I would like to request a custom balloon decoration quote."
      />
    </>
  );
}
