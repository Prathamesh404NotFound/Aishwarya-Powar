import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CONTACT_IMAGE, SITE } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/Button';
import { CornerFrame } from '../components/CornerFrame';
import { TestimonialMarquee } from '../components/TestimonialMarquee';

const EVENT_TYPE_OPTIONS = [
  'Wedding',
  'Engagement',
  'Cultural Event',
  'Social / Community Event',
  'Special Event',
  'Brand Collaboration',
];

/**
 * Optional: drop in a Formspree / Web3Forms endpoint URL to deliver real emails:
 * e.g. 'https://formspree.io/f/xxxxxxxx'
 */
const BOOKING_FORM_ENDPOINT = '';

export const ContactPage: React.FC = () => {
  usePageMeta(
    'Contact — Aishwarya Powar',
    'Submit an event hosting or collaboration inquiry for Aishwarya Powar in Kolhapur, Maharashtra and beyond.'
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Wedding');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const summaryText = `Event Inquiry for Aishwarya Powar\nName: ${name}\nEmail: ${email}\nPhone/WhatsApp: ${phone || 'N/A'}\nEvent Type: ${eventType}\nDate: ${eventDate || 'TBD'}\nCity/Venue: ${location || 'TBD'}\nDetails: ${message}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and event details.');
      return;
    }

    setSubmitting(true);
    try {
      if (BOOKING_FORM_ENDPOINT) {
        const res = await fetch(BOOKING_FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name,
            email,
            phone,
            eventType,
            eventDate,
            location,
            message,
          }),
        });
        if (!res.ok) throw new Error('Unable to send right now.');
      }
      setSubmitted(true);
    } catch {
      setError('Could not submit right now. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <>
      <section className="ap-section ap-page-top">
        <div className="ap-container">
          <motion.div
            className="ap-section-header"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="ap-eyebrow">
              <span className="ap-eyebrow-dot" />
              {SITE.responseTime}
            </span>
            <h1 className="type-h1">Let&apos;s set the stage</h1>
            <p className="ap-section-desc">
              Planning a wedding, engagement, cultural program, community gathering, or special
              event in Kolhapur or beyond? Share your dates and details below.
            </p>
          </motion.div>

          <div className="ap-contact-grid">
            <form className="ap-contact-form" onSubmit={handleSubmit} noValidate>
              {submitted ? (
                <div
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    gap: 16,
                    padding: '24px 0',
                  }}
                >
                  <span className="ap-tag-pill" style={{ background: '#000', color: '#fff' }}>
                    Inquiry ready
                  </span>
                  <h2 className="type-h2-sm">Thank you, {name}!</h2>
                  <p className="ap-section-desc">
                    Your <strong>{eventType}</strong> inquiry has been prepared
                    {eventDate ? ` for ${eventDate}` : ''}. You can copy your booking summary below
                    or send another inquiry.
                  </p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <Button variant="dark" onClick={copySummary}>
                      {copied ? 'Summary copied!' : 'Copy inquiry summary'}
                    </Button>
                    <Button
                      variant="text-dark"
                      onClick={() => {
                        setName('');
                        setEmail('');
                        setPhone('');
                        setEventDate('');
                        setLocation('');
                        setMessage('');
                        setSubmitted(false);
                      }}
                    >
                      Send another
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="ap-form-row">
                    <label className="ap-form-field">
                      <span className="type-label">Name *</span>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your full name"
                        className="ap-input"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </label>

                    <label className="ap-form-field">
                      <span className="type-label">Email *</span>
                      <input
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        className="ap-input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </label>
                  </div>

                  <div className="ap-form-row">
                    <label className="ap-form-field">
                      <span className="type-label">Phone / WhatsApp</span>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+91 ..."
                        className="ap-input"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </label>

                    <label className="ap-form-field">
                      <span className="type-label">Event Type</span>
                      <select
                        name="eventType"
                        className="ap-input"
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                      >
                        {EVENT_TYPE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="ap-form-row">
                    <label className="ap-form-field">
                      <span className="type-label">Event Date</span>
                      <input
                        type="date"
                        name="eventDate"
                        className="ap-input"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                      />
                    </label>

                    <label className="ap-form-field">
                      <span className="type-label">City / Venue</span>
                      <input
                        type="text"
                        name="location"
                        placeholder="e.g. Kolhapur"
                        className="ap-input"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      />
                    </label>
                  </div>

                  <label className="ap-form-field" style={{ flex: 1 }}>
                    <span className="type-label">Event Details *</span>
                    <textarea
                      name="message"
                      placeholder="Tell us about your event, schedule, and audience vibe..."
                      className="ap-textarea"
                      style={{ flex: 1 }}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </label>

                  {error && (
                    <p
                      role="alert"
                      style={{ color: '#b91c1c', fontSize: 13.5, fontWeight: 500, margin: 0 }}
                    >
                      {error}
                    </p>
                  )}

                  <Button
                    type="submit"
                    variant="dark"
                    style={{ width: '100%', padding: '16px 24px', opacity: submitting ? 0.65 : 1 }}
                  >
                    {submitting ? 'Sending...' : 'Send event inquiry'}
                  </Button>
                </>
              )}
            </form>

            <div className="ap-contact-img-wrap">
              <img src={CONTACT_IMAGE} alt="Live event stage ambiance" />
              <CornerFrame color="rgba(255,255,255,0.65)" size={16} strokeWidth={2} padding={16} />
            </div>
          </div>
        </div>
      </section>

      <TestimonialMarquee />
    </>
  );
};
