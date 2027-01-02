import React from 'react';
import {
  ArrowRight,
  CakeSlice,
  Clock3,
  MessageCircle,
  Palette,
} from 'lucide-react';
import { CRAFT_PILLARS, PROCESS_STEPS, SITE_CONFIG, SITE_IMAGES } from '../data/siteData.js';
import { buildHref } from '../lib/router.js';
import Breadcrumb from '../components/Breadcrumb.jsx';
import CtaBanner from '../components/CtaBanner.jsx';

const ICONS = {
  Palette,
  Clock3,
  CakeSlice,
  MessageCircle,
};

export default function AboutPage() {
  return (
    <>
      <div className="container">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
        <header className="page-hero">
          <span className="eyebrow">The Studio</span>
          <div className="page-hero-row">
            <div>
              <h1 className="display-md">Thoughtful Styling, Baked With Care</h1>
              <p className="body-lg">
                {SITE_CONFIG.brandName} brings bespoke balloon design and artisan
                cake baking together under one roof so your decor palette and cake
                always feel naturally paired.
              </p>
            </div>
          </div>
        </header>
      </div>

      {/* Studio Story */}
      <section className="section">
        <div className="container story-grid">
          <div className="story-media">
            <img
              src={SITE_IMAGES.about}
              alt="Matte latex balloon colour swatches, silk ribbons, eucalyptus sprigs, and studio sketch notebook"
            />
          </div>

          <div className="story-copy">
            <span className="eyebrow">Our Approach</span>
            <h2 className="headline-lg">
              Calm, cohesive rooms built around your occasion
            </h2>
            <p className="body-lg">
              Instead of bright novelty party supplies, we work with muted double-stuffed
              latex tones, matte freestanding arches, linen drapery, and fresh
              botanical accents that sit gently inside real homes and intimate venues.
            </p>
            <p className="body-md">
              In our studio kitchen, celebration cakes are baked in small batches
              using Belgian couverture chocolate, cultured butter, and real fruit
              compotes—finished with restrained sweetness and tinted to echo your
              event installation.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
              <a href={buildHref('/decorations')} className="btn btn-primary">
                Explore Decorations
              </a>
              <a href={buildHref('/cakes')} className="btn btn-outline">
                View Cake Menu
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Craft Pillars */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Our Craft</span>
              <h2 className="headline-lg">What Guides Every Setup</h2>
            </div>
          </div>

          <div className="grid-4">
            {CRAFT_PILLARS.map((pillar) => {
              const Icon = ICONS[pillar.icon] || Palette;
              return (
                <article key={pillar.title} className="feature-card">
                  <span className="icon-badge" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Booking Process</span>
              <h2 className="headline-lg">How It Works</h2>
            </div>
            <a href={buildHref('/contact')} className="section-link">
              Start an enquiry <ArrowRight size={15} />
            </a>
          </div>

          <div className="grid-4">
            {PROCESS_STEPS.map((step) => (
              <article key={step.step} className="feature-card">
                <span className="process-step-num">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editable Note */}
      <section className="section-tight">
        <div className="container">
          <div className="note-callout">
            <strong>Studio Template Note:</strong> Brand name ({SITE_CONFIG.brandName}),
            service city, opening hours, contact details, and testimonials are structured
            as editable placeholders in <code>src/data/siteData.js</code> so you can
            swap in your real studio story and business information in one place.
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
