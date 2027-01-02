import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { FAQS, SITE_CONFIG, buildWhatsAppUrl } from '../data/siteData.js';
import Breadcrumb from '../components/Breadcrumb.jsx';

const EVENT_TYPES = [
  'Birthday Decorations',
  'Anniversary Decorations',
  'Baby Shower Decorations',
  'Room Decorations',
  'Balloon Arches',
  'Balloon Backdrops',
  'Surprise Decorations',
  'Custom Event Decorations',
  'Custom Cake Order',
  'Decor & Cake Package',
];

export default function ContactPage({ params }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'Birthday Decorations',
    eventDate: '',
    eventTime: '',
    venue: '',
    palette: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [saving, setSaving] = useState(false);
  const [apiError, setApiError] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const subject = params.get('subject');
    const type = params.get('type');
    setForm((prev) => ({
      ...prev,
      eventType:
        type && EVENT_TYPES.includes(type) ? type : prev.eventType,
      message: subject
        ? `Interested in: ${subject}. `
        : prev.message,
    }));
  }, [params]);

  const now = new Date();
  const minEventDate = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.phone.trim()) next.phone = 'Please enter a phone or WhatsApp number.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.eventDate) next.eventDate = 'Please choose your preferred event date.';
    else if (form.eventDate < minEventDate) next.eventDate = 'Please choose today or a future date.';
    if (form.phone.trim() && !/^[+0-9() .-]{8,20}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone or WhatsApp number.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || saving) return;
    setSaving(true);
    setApiError('');
    const summaryText = ['Occasion: ' + form.eventType, form.eventTime ? 'Preferred time: ' + form.eventTime : null, 'Preferred palette / flavour: ' + form.palette.trim(), form.message.trim() ? 'Notes: ' + form.message.trim() : null].filter(Boolean).join('\n');
    try {
      const isCake = form.eventType === 'Custom Cake Order';
      const response = await fetch(isCake ? '/api/orders' : '/api/bookings', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name: form.name, phone: form.phone, email: form.email, eventDate: form.eventDate, eventTime: form.eventTime, address: form.venue, eventType: form.eventType, itemName: form.eventType, amount: 0, paymentMethod: 'cash', notes: summaryText }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not save your request. Please try again.');
      const waMessage = ['Hi ' + SITE_CONFIG.brandName + ', I have submitted a celebration request.', 'Reference: ' + result.reference, 'Name: ' + form.name.trim(), 'Phone: ' + form.phone.trim(), form.email.trim() ? 'Email: ' + form.email.trim() : null, 'Occasion: ' + form.eventType, 'Date: ' + form.eventDate, form.eventTime ? 'Preferred time: ' + form.eventTime : null, form.venue.trim() ? 'Venue / Area: ' + form.venue.trim() : null, form.palette.trim() ? 'Palette / Flavour: ' + form.palette.trim() : null, form.message.trim() ? 'Notes: ' + form.message.trim() : null].filter(Boolean).join('\n');
      setSubmitted({ name: form.name.trim(), eventType: form.eventType, eventDate: form.eventDate, eventTime: form.eventTime, venue: form.venue.trim(), reference: result.reference, waUrl: buildWhatsAppUrl(waMessage) });
    } catch (error) {
      setApiError(error.message || 'Could not save your request.');
    } finally { setSaving(false); }
  };

  return (
    <>
      <div className="container">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
        <header className="page-hero">
          <span className="eyebrow">Reserve Your Date</span>
          <div className="page-hero-row">
            <div>
              <h1 className="display-md">Contact &amp; Enquiry</h1>
              <p className="body-lg">
                Share your celebration date, space, and colour or cake ideas. We
                will reply with clear availability and a tailored quote.
              </p>
            </div>
          </div>
        </header>
      </div>

      <section className="section">
        <div className="container contact-grid">
          <div className="panel-card">
            <h2 className="headline-md" style={{ marginBottom: '6px' }}>
              Send an Enquiry Form
            </h2>
            <p className="body-md" style={{ marginBottom: '24px' }}>
              Fill in the details below to generate a pre-filled WhatsApp brief for
              our styling team.
            </p>

            {submitted ? (
              <div className="form-success" role="status">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle2 size={22} color="var(--tertiary)" />
                  <h3>Enquiry Ready to Send</h3>
                </div>
                <p className="body-md">
                  Thank you, <strong>{submitted.name}</strong>. Your{' '}
                  <strong>{submitted.eventType}</strong> request for{' '}
                  <strong className="mono">{submitted.eventDate}</strong> has been saved as a request. The studio will contact you to confirm availability. You can also share the reference on WhatsApp.
                </p>
                <div className="booking-confirmation-details" aria-label="Request summary">
                  <div><span>Service</span><strong>{submitted.eventType}</strong></div>
                  <div><span>Event date</span><strong className="mono">{submitted.eventDate}</strong></div>
                  {submitted.eventTime && <div><span>Preferred time</span><strong className="mono">{submitted.eventTime}</strong></div>}
                  {submitted.venue && <div><span>Venue / area</span><strong>{submitted.venue}</strong></div>}
                </div>
                <p className="body-md"><strong>Request reference: <span className="mono">{submitted.reference}</span></strong></p>
                <p className="field-helper">This is an enquiry, not a confirmed booking. Your date and final price will be confirmed by the studio.</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '6px' }}>
                  <a
                    href={submitted.waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-whatsapp"
                  >
                    <MessageCircle size={16} />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setSubmitted(null)}
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label htmlFor="enq-name">Full Name *</label>
                  <input
                    id="enq-name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(errors.name)}
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your name"
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="field">
                  <label htmlFor="enq-phone">Phone / WhatsApp *</label>
                  <input
                    id="enq-phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    aria-invalid={Boolean(errors.phone)}
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>

                <div className="field">
                  <label htmlFor="enq-email">Email (optional)</label>
                  <input
                    id="enq-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                <div className="field">
                  <label htmlFor="enq-type">Occasion / Service</label>
                  <select
                    id="enq-type"
                    value={form.eventType}
                    onChange={(e) => updateField('eventType', e.target.value)}
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="enq-date">Event Date *</label>
                  <input
                    id="enq-date"
                    type="date"
                    required
                    aria-invalid={Boolean(errors.eventDate)}
                    min={minEventDate}
                    value={form.eventDate}
                    onChange={(e) => updateField('eventDate', e.target.value)}
                  />
                  {errors.eventDate && (
                    <span className="field-error">{errors.eventDate}</span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="enq-time">Preferred Setup / Delivery Time (optional)</label>
                  <input
                    id="enq-time"
                    type="time"
                    value={form.eventTime}
                    onChange={(e) => updateField('eventTime', e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="enq-venue">Venue or Neighbourhood</label>
                  <input
                    id="enq-venue"
                    type="text"
                    value={form.venue}
                    onChange={(e) => updateField('venue', e.target.value)}
                    placeholder="e.g., Home, banquet hall, or your area"
                  />
                </div>

                <div className="field full">
                  <label htmlFor="enq-palette">Preferred Palette or Cake Flavour</label>
                  <input
                    id="enq-palette"
                    type="text"
                    value={form.palette}
                    onChange={(e) => updateField('palette', e.target.value)}
                    placeholder="e.g., Pastel birthday setup, chocolate truffle cake"
                  />
                </div>

                <div className="field full">
                  <label htmlFor="enq-message">Additional Notes</label>
                  <textarea
                    id="enq-message"
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Share wall size, guest count, eggless requirement, or setup timing preferences..."
                  />
                  <span className="field-helper">
                    Your request is securely saved. No customer account or online payment is required.
                  </span>
                </div>

                {apiError && <div className="field-error" role="alert">{apiError}</div>}
                <div className="field full" style={{ marginTop: '4px' }}>
                  <button type="submit" disabled={saving} className="btn btn-primary" style={{ width: '100%' }}>
                    {saving ? 'Saving Request…' : 'Submit Booking Request'}
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="panel-card">
              <span className="eyebrow">Studio Details</span>
              <h2 className="headline-md" style={{ marginTop: '6px' }}>
                Direct Contact
              </h2>

              <div className="contact-detail-list">
                <div className="contact-detail-item">
                  <span className="icon-badge">
                    <Phone size={16} />
                  </span>
                  <div>
                    <strong>Phone</strong>
                    {SITE_CONFIG.phoneHref !== '#' ? <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a> : <span>{SITE_CONFIG.phoneDisplay}</span>}
                  </div>
                </div>

                <div className="contact-detail-item">
                  <span className="icon-badge">
                    <Mail size={16} />
                  </span>
                  <div>
                    <strong>Email</strong>
                    {SITE_CONFIG.email.includes('@') ? <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a> : <span>{SITE_CONFIG.email}</span>}
                  </div>
                </div>

                <div className="contact-detail-item">
                  <span className="icon-badge">
                    <MapPin size={16} />
                  </span>
                  <div>
                    <strong>Studio Address</strong>
                    <span>{SITE_CONFIG.address}</span>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <span className="icon-badge">
                    <Clock3 size={16} />
                  </span>
                  <div>
                    <strong>Hours</strong>
                    <span>{SITE_CONFIG.hours}</span>
                  </div>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hi ${SITE_CONFIG.brandName}, I would like to check availability for an upcoming celebration.`
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
                style={{ width: '100%', marginTop: '24px' }}
              >
                <MessageCircle size={16} />
                Chat Directly on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Common Questions</span>
              <h2 className="headline-lg">Before You Book</h2>
            </div>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className={`faq-item${isOpen ? ' open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <ChevronDown size={17} aria-hidden="true" />
                  </button>
                  {isOpen && <div className="faq-answer">{item.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
