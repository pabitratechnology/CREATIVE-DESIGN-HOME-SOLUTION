import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import '../css/pages/contact.css';
import { CONTACT_SERVICES, PAGE_HERO_IMAGES } from '../data/siteContent.js';

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  services: [],
  plot: '',
  brief: ''
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [copied, setCopied] = useState('');
  const hour = new Date().getHours();
  const day = new Date().getDay();
  const isOpen = day !== 0 && hour >= 9 && hour < 20;
  const copyText = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied(''), 2000);
    } catch {
      /* fallback silently */
    }
  };
  const update = (field, value) => setForm(current => ({ ...current, [field]: value }));
  const toggleService = service => update(
    'services',
    form.services.includes(service)
      ? form.services.filter(item => item !== service)
      : [...form.services, service]
  );
  const send = () => {
    const name = [form.firstName, form.lastName].filter(Boolean).join(' ');
    const message = `Name: ${name}\nPhone: ${form.phone}\nEmail: ${form.email}\nServices: ${form.services.join(', ')}\nPlot Size: ${form.plot} sq. ft.\nBrief: ${form.brief}`;
    window.open(`https://wa.me/917978032577?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="contact-hub-page">
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        eyebrow="Get in Touch"
        title="Start Your Design"
        accent="Conversation Today"
        subtitle="Share your plot size, Vastu orientation and construction goals. Receive direct guidance from Er. Dillip Ku. Mohanty and our engineering team."
        image={PAGE_HERO_IMAGES.contact}
        imageAlt="Warm contemporary residential living space"
        highlights={[
          { value: '+91 79780 32577', label: 'Direct Consultation Line' },
          { value: 'Mon – Sat', label: '9:30 AM – 7:30 PM' },
          { value: 'Odisha', label: 'Cuttack · Bhubaneswar · Puri' }
        ]}
      />

      {/* Section 1: Consultation Form + Studio Visual */}
      <section id="contact" className="sec lt contact-page">
        <div className="w contact-layout">
          <div className="contact-intro">
            <span className="contact-eyebrow">Free Initial Consultation</span>
            <h2>Tell Us About Your <span>Space &amp; Plot</span></h2>
            <p>Fill out your details and selected services to start a direct WhatsApp consultation with our engineering desk.</p>
            <figure className="contact-visual">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
                alt="Warm, contemporary home interior"
                loading="lazy"
              />
              <figcaption><span aria-hidden="true">●</span> Odisha, India</figcaption>
            </figure>

            <div className="contact-direct-cards">
              <div className="contact-direct-card">
                <a href="tel:+917978032577">
                  <strong>Phone / Call · <span style={{ color: isOpen ? '#6EE7B7' : '#FCA5A5' }}>{isOpen ? '● Open Now' : '● Closed'}</span></strong>
                  <span>+91 79780 32577 / 98615 80152</span>
                </a>
                <button type="button" className="btn b2" style={{ marginTop: 8, padding: '6px 12px', fontSize: '0.64rem' }} onClick={() => copyText('phone', '+917978032577')}>
                  {copied === 'phone' ? 'Copied ✓' : 'Copy Number'}
                </button>
              </div>
              <div className="contact-direct-card">
                <a href="mailto:dillipmohanty17@gmail.com">
                  <strong>Email Desk</strong>
                  <span>dillipmohanty17@gmail.com</span>
                </a>
                <button type="button" className="btn b2" style={{ marginTop: 8, padding: '6px 12px', fontSize: '0.64rem' }} onClick={() => copyText('email', 'dillipmohanty17@gmail.com')}>
                  {copied === 'email' ? 'Copied ✓' : 'Copy Email'}
                </button>
              </div>
            </div>
          </div>

          <form className="fc contact-form" onSubmit={event => { event.preventDefault(); send(); }}>
            <div className="contact-name-row">
              <div className="contact-field">
                <label htmlFor="contact-first-name">First Name</label>
                <input
                  id="contact-first-name"
                  type="text"
                  placeholder="Enter your first name"
                  autoComplete="given-name"
                  value={form.firstName}
                  onChange={event => update('firstName', event.target.value)}
                />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-last-name">Last Name</label>
                <input
                  id="contact-last-name"
                  type="text"
                  placeholder="Enter your last name"
                  autoComplete="family-name"
                  value={form.lastName}
                  onChange={event => update('lastName', event.target.value)}
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                placeholder="Enter your email address"
                autoComplete="email"
                value={form.email}
                onChange={event => update('email', event.target.value)}
              />
            </div>

            <div className="contact-field contact-name-row">
              <div className="contact-field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={event => update('phone', event.target.value)}
                />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-plot">Plot Size (sq. ft.)</label>
                <input
                  id="contact-plot"
                  type="number"
                  placeholder="e.g., 1500"
                  value={form.plot}
                  onChange={event => update('plot', event.target.value)}
                />
              </div>
            </div>

            <div className="contact-field">
              <label>Services Needed</label>
              <div className="ck">
                {CONTACT_SERVICES.map(service => (
                  <label key={service}>
                    <input
                      type="checkbox"
                      checked={form.services.includes(service)}
                      onChange={() => toggleService(service)}
                    />
                    {service}
                  </label>
                ))}
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-brief">Project Brief &amp; Location</label>
              <textarea
                id="contact-brief"
                rows="4"
                placeholder="Share your plot facing, number of floors (G / G+1 / G+2), city and timeline..."
                value={form.brief}
                onChange={event => update('brief', event.target.value)}
              />
            </div>

            <button className="btn b1 contact-submit" type="submit">
              Send Inquiry via WhatsApp →
            </button>
          </form>
        </div>
      </section>

      {/* Section 2: Calculator & Service Areas */}
      <section className="cta-band">
        <div className="w cta-band-box">
          <div>
            <span className="eye">Self-Service Budget Tool</span>
            <h2>Want an Instant Cost Breakdown First?</h2>
            <p>Try our interactive Construction Cost Estimator to calculate approximate built-up costs and download a PDF report.</p>
          </div>
          <div>
            <Link className="btn b1" to="/services/construction-cost-estimation">Open Cost Calculator →</Link>
            <Link className="btn b2" to="/projects">Browse Projects</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
