import React, { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  DECORATION_CATEGORIES,
  DECORATION_PACKAGES,
} from '../data/siteData.js';
import ProductCard from '../components/ProductCard.jsx';

export default function DecorationsPage({ params, savedIds, onToggleSave }) {
  const paramCategory = params.get('category');
  const resolveCategory = (val) =>
    val && DECORATION_CATEGORIES.includes(val) ? val : 'All';

  const [category, setCategory] = useState(() => resolveCategory(paramCategory));
  const [search, setSearch] = useState('');

  useEffect(() => {
    setCategory(resolveCategory(params.get('category')));
  }, [params]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return DECORATION_PACKAGES.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      const matchesSearch =
        !query ||
        `${item.name} ${item.category} ${item.shortDesc} ${item.palette}`
          .toLowerCase()
          .includes(query);
      return matchesCat && matchesSearch;
    });
  }, [category, search]);

  return (
    <>
      <div className="container">
        <header className="page-hero" style={{ paddingTop: '44px' }}>
          <span className="eyebrow">Event Styling Catalogue</span>
          <div className="page-hero-search-row">
            <div className="page-hero-search-copy">
              <h1 className="display-md">Balloon &amp; Event Decorations</h1>
              <p className="body-lg">
                Browse curated balloon arches, ring backdrops, romantic room
                setups, and custom installations. All prices are editable
                starting estimates including on-site setup.
              </p>
            </div>

            <label className="search-input-wrap page-hero-search">
              <Search size={15} aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search setups, colors, themes..."
                aria-label="Search decoration setups, colors, or themes"
              />
            </label>
          </div>
        </header>
      </div>

      <section className="section-tight" style={{ paddingBottom: '72px' }}>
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

          <p className="catalog-count">
            Showing {filtered.length} decoration{' '}
            {filtered.length === 1 ? 'package' : 'packages'}
          </p>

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
              <h3>No decoration packages match that filter</h3>
              <p>Try clearing your search or choosing another occasion category.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setCategory('All');
                  setSearch('');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
