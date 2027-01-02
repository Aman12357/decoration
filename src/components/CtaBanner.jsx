import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteData.js';
import { buildHref } from '../lib/router.js';

export default function CtaBanner({
  eyebrow = 'READY TO PLAN?',
  heading = 'Reserve Your Date With Our Styling Team',
  description = 'Share your event date, preferred color palette, and cake flavour on WhatsApp for a tailored availability check and quote.',
  waText = `Hi ${SITE_CONFIG.brandName}, I would like to reserve a date for a celebration setup and/or custom cake. Please share availability.`,
  secondaryLabel = 'Send Enquiry Form',
  secondaryTo = '/contact',
}) {
  return (
    <section className="section-tight">
      <div className="container">
        <div className="cta-banner">
          <div className="cta-banner-copy">
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="headline-lg">{heading}</h2>
            <p>{description}</p>
          </div>
          <div className="cta-banner-actions">
            <a
              href={buildWhatsAppUrl(waText)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={16} aria-hidden="true" />
              Enquire on WhatsApp
            </a>
            <a href={buildHref(secondaryTo)} className="btn btn-outline">
              {secondaryLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
