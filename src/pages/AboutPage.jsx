import React from 'react';
import { ArrowRight, MessageCircle, Palette, CalendarCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData.js';
import { buildHref } from '../lib/router.js';
import Breadcrumb from '../components/Breadcrumb.jsx';
import CtaBanner from '../components/CtaBanner.jsx';

const STEPS = [
  {
    icon: Palette,
    title: 'Browse ideas',
    desc: 'Explore the decoration and cake listings to find a style that suits your occasion.',
  },
  {
    icon: MessageCircle,
    title: 'Share your requirements',
    desc: 'Send an enquiry with your event date, preferred time, venue or area, and the design you have in mind.',
  },
  {
    icon: CalendarCheck,
    title: 'Confirm the details',
    desc: 'The studio will need to confirm availability, the final design, delivery or setup details, and the final price with you.',
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="container">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
        <header className="page-hero">
          <span className="eyebrow">About</span>
          <div className="page-hero-row">
            <div>
              <h1 className="display-md">Plan your celebration with confidence</h1>
              <p className="body-lg">
                {SITE_CONFIG.brandName} brings decoration ideas and celebration
                cake options together in one place. Browse the listings, share
                what you need, and confirm the details with the studio before
                making plans.
              </p>
            </div>
          </div>
        </header>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Enquiry Process</span>
              <h2 className="headline-lg">Three simple steps</h2>
              <p className="body-md">
                An enquiry is a request for information, not a confirmed booking.
                Your date and final price are confirmed directly by the studio.
              </p>
            </div>
          </div>

          <div className="grid-3">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <article key={step.title} className="feature-card">
                  <span className="icon-badge" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span className="process-step-num">0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="note-callout">
            <strong>About prices and photos:</strong> Listings show indicative
            starting prices and illustrative design references. The exact design,
            availability, customisation, venue requirements, and final quote
            should be confirmed with the studio before ordering.
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 20 }}>
            <a href={buildHref('/decorations')} className="btn btn-primary">
              Explore Decorations
            </a>
            <a href={buildHref('/cakes')} className="btn btn-outline">
              View Cakes
            </a>
            <a href={buildHref('/contact')} className="btn btn-outline">
              Send an Enquiry <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
