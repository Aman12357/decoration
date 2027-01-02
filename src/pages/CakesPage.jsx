import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { CAKES, CAKE_CATEGORIES } from '../data/siteData.js';
import ProductCard from '../components/ProductCard.jsx';

export default function CakesPage({ savedIds, onToggleSave }) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return CAKES.filter((cake) => {
      const matchesCat = category === 'All' || cake.category === category;
      const matchesSearch =
        !query ||
        `${cake.name} ${cake.category} ${cake.flavourShort} ${cake.weightShort} ${cake.flavourProfile} ${cake.shortDesc}`
          .toLowerCase()
          .includes(query);
      return matchesCat && matchesSearch;
    });
  }, [category, search]);

  return (
    <>
      <div className="container">
        <header className="page-hero" style={{ paddingTop: '44px' }}>
          <span className="eyebrow">Celebration Cake Options</span>
          <div className="page-hero-search-row">
            <div className="page-hero-search-copy">
              <h1 className="display-md">Explore Celebration Cakes</h1>
              <p className="body-lg">
                Browse cake styles, flavour ideas, and available size options.
                Share your preferred design and requirements with the studio
                to confirm availability and the final quote.
              </p>
            </div>

            <label className="search-input-wrap page-hero-search">
              <Search size={15} aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by flavour, style, occasion..."
                aria-label="Search cakes by flavour, style, or occasion"
              />
            </label>
          </div>
        </header>
      </div>

      <section className="section-tight" style={{ paddingBottom: '72px' }}>
        <div className="container">
          <div className="note-callout" role="note" style={{ marginBottom: 20 }}>
            Product images are illustrative design references, not a guarantee of
            the finished cake. Prices and size options are indicative; confirm
            ingredients, availability, customisation, and the final price before ordering.
          </div>
          <div className="filter-chips" role="group" aria-label="Cake categories">
            {CAKE_CATEGORIES.map((cat) => (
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
            Showing {filtered.length} {filtered.length === 1 ? 'cake' : 'cakes'}
          </p>

          {filtered.length > 0 ? (
            <div className="grid-3">
              {filtered.map((cake) => (
                <ProductCard
                  key={cake.id}
                  item={cake}
                  isSaved={savedIds.includes(cake.id)}
                  onToggleSave={onToggleSave}
                  showCakeMeta
                  actionLabelOverride="Order on WhatsApp"
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="icon-badge">
                <Search size={18} />
              </span>
              <h3>No cakes match that filter</h3>
              <p>Try clearing your search or choosing another cake category.</p>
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
