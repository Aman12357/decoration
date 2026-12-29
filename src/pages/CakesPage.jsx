import React, { useMemo, useState } from 'react';
import { CakeSlice, Clock3, Leaf, Palette, Search } from 'lucide-react';
import { CAKES, CAKE_CATEGORIES, CAKE_SIZE_GUIDE } from '../data/siteData.js';
import Breadcrumb from '../components/Breadcrumb.jsx';
import ProductCard from '../components/ProductCard.jsx';
import CtaBanner from '../components/CtaBanner.jsx';

export default function CakesPage({ savedIds, onToggleSave }) {
  const [category, setCategory] = useState('All Cakes');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = CAKES.filter((cake) => {
      const matchesCat =
        category === 'All Cakes' ||
        (category === 'Eggless Options'
          ? cake.egglessAvailable
          : cake.category === category);
      const matchesSearch =
        !query ||
        `${cake.name} ${cake.category} ${cake.shortDesc} ${cake.flavourProfile}`
          .toLowerCase()
          .includes(query);
      return matchesCat && matchesSearch;
    });

    if (sort === 'low-high') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'high-low') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, search, sort]);

  return (
    <>
      <div className="container">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Cakes' }]} />
        <header className="page-hero">
          <span className="eyebrow">Artisan Patisserie</span>
          <div className="page-hero-row">
            <div>
              <h1 className="display-md">Celebration Cake Menu</h1>
              <p className="body-lg">
                Scratch-baked in small batches using Belgian couverture chocolate,
                cultured butter, and seasonal fruit—designed to pair effortlessly
                with your balloon palette.
              </p>
            </div>
            <span className="result-count">
              Showing {filtered.length} of {CAKES.length} cakes
            </span>
          </div>
        </header>
      </div>

      <section className="section-tight">
        <div className="container">
          <div className="info-strip">
            <div className="info-strip-item">
              <span className="icon-badge">
                <CakeSlice size={17} />
              </span>
              <div>
                <strong>Baked Fresh</strong>
                <span>Small batches per event</span>
              </div>
            </div>
            <div className="info-strip-item">
              <span className="icon-badge icon-badge-sage">
                <Leaf size={17} />
              </span>
              <div>
                <strong>Eggless Options</strong>
                <span>Available across core flavours</span>
              </div>
            </div>
            <div className="info-strip-item">
              <span className="icon-badge">
                <Palette size={17} />
              </span>
              <div>
                <strong>Palette Matched</strong>
                <span>Tinted to suit your decor</span>
              </div>
            </div>
            <div className="info-strip-item">
              <span className="icon-badge">
                <Clock3 size={17} />
              </span>
              <div>
                <strong>48h Lead Time</strong>
                <span>72h for fresh floral tiers</span>
              </div>
            </div>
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

          <div className="toolbar">
            <label className="search-input-wrap">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search flavours, chocolate, rose, vanilla..."
                aria-label="Search cakes"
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
              {filtered.map((cake) => (
                <ProductCard
                  key={cake.id}
                  item={cake}
                  isSaved={savedIds.includes(cake.id)}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="icon-badge">
                <Search size={18} />
              </span>
              <h3>No cakes found</h3>
              <p>Try clearing your search or selecting another filter.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setCategory('All Cakes');
                  setSearch('');
                  setSort('featured');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Portion Planning</span>
              <h2 className="headline-lg">Size &amp; Tier Guide</h2>
            </div>
          </div>

          <div className="guide-table-wrap">
            <table className="guide-table">
              <thead>
                <tr>
                  <th>Weight</th>
                  <th>Format</th>
                  <th>Estimated Servings</th>
                  <th>Well Suited For</th>
                </tr>
              </thead>
              <tbody>
                {CAKE_SIZE_GUIDE.map((row) => (
                  <tr key={row.weight}>
                    <td>
                      <strong>{row.weight}</strong>
                    </td>
                    <td>{row.tiers}</td>
                    <td className="mono">{row.servings}</td>
                    <td>{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="PAIR DECOR & CAKE"
        heading="Order a Cake Matched to Your Setup"
        description="Tell us your guest count, preferred sponge, eggless preference, and inscription message on WhatsApp to confirm baking availability."
        waText="Hi Atelier Fête, I would like to order a custom celebration cake. Please share availability and flavour options."
      />
    </>
  );
}
