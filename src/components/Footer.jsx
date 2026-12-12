import { useState } from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo.jsx';
import { SERVICES } from '../data/siteContent.js';

const FOOTER_LINKS = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/projects', 'Projects'],
  ['/view3d', '3D View'],
  ['/process', 'Process'],
  ['/insights', 'Insights'],
  ['/contact', 'Contact']
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [copied, setCopied] = useState('');

  const now = new Date();
  const isOpen = now.getDay() !== 0 && now.getHours() >= 9 && now.getHours() < 20;

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const copyText = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied(''), 2000);
    } catch {
      /* ignore clipboard failures */
    }
  };

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="adv-footer">
      {/* Top animated gold hairline divider */}
      <div className="adv-footer-divider" aria-hidden="true" />
      <div className="adv-footer-blueprint" aria-hidden="true" />
      <div className="adv-footer-glow" aria-hidden="true" />

      <div className="w adv-footer-inner">
        {/* 1. Executive Quick-Info Strip */}
        <div className="adv-footer-strip">
          <div className="adv-strip-item">
            <span className="adv-strip-icon" aria-hidden="true">✆</span>
            <div>
              <small>
                Direct Consultation ·{' '}
                <span className={isOpen ? 'adv-open' : 'adv-closed'}>
                  {isOpen ? '● Open Now' : '● Closed'}
                </span>
              </small>
              <a href="tel:+917978032577">+91 79780 32577 / 98615 80152</a>
            </div>
          </div>

          <div className="adv-strip-item">
            <span className="adv-strip-icon" aria-hidden="true">◷</span>
            <div>
              <small>Studio Hours</small>
              <strong>Mon – Sat · 9:00 AM – 8:00 PM</strong>
            </div>
          </div>

          <div className="adv-strip-item">
            <span className="adv-strip-icon" aria-hidden="true">◈</span>
            <div>
              <small>Service Coverage</small>
              <strong>Cuttack · Bhubaneswar · Puri · Odisha</strong>
            </div>
          </div>
        </div>

        {/* 2. Four-Column Architectural Footer Grid */}
        <div className="adv-footer-grid">
          {/* Col 1: Brand & Mission */}
          <div className="adv-footer-col adv-footer-brand-col">
            <Link to="/" className="logo footer-logo" aria-label="Creative Design and Home Solution home">
              <BrandLogo size="footer" />
            </Link>
            <p className="adv-footer-bio">
              Engineering-led turnkey execution by <strong>Er. Dillip Ku. Mohanty</strong>—uniting
              Vastu-compliant planning, 3D visualization, transparent BOQ costing and genuine material supply.
            </p>
            <div className="adv-footer-socials" aria-label="Social and messaging links">
              <Link to="/contact" aria-label="Instagram" title="Instagram">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </Link>
              <Link to="/contact" aria-label="Facebook" title="Facebook">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8z"/></svg>
              </Link>
              <a href="https://wa.me/917978032577" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20.5 11.7a8.3 8.3 0 0 1-12.3 7.2L3 20l1.2-5A8.3 8.3 0 1 1 20.5 11.7Z"/></svg>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="adv-footer-col">
            <h3 className="adv-col-title">Navigation</h3>
            <ul className="adv-link-list">
              {FOOTER_LINKS.map(([to, label]) => (
                <li key={to}>
                  <Link to={to}>
                    <span className="adv-arrow" aria-hidden="true">→</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Core Services */}
          <div className="adv-footer-col">
            <h3 className="adv-col-title">Our Services</h3>
            <ul className="adv-link-list">
              {SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <Link to={`/services/${srv.slug}`}>
                    <span className="adv-arrow" aria-hidden="true">◇</span>
                    {srv.title.replace(' & ', ' / ')}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Newsletter */}
          <div className="adv-footer-col">
            <h3 className="adv-col-title">Get In Touch</h3>
            <div className="adv-contact-block">
              <div className="adv-contact-line">
                <a href="tel:+917978032577">✆ +91 79780 32577</a>
                <button
                  type="button"
                  className="adv-copy-btn"
                  onClick={() => copyText('phone', '+917978032577')}
                >
                  {copied === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="adv-contact-line">
                <a href="mailto:dillipmohanty17@gmail.com">✉ dillipmohanty17@gmail.com</a>
                <button
                  type="button"
                  className="adv-copy-btn"
                  onClick={() => copyText('email', 'dillipmohanty17@gmail.com')}
                >
                  {copied === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <form className="adv-newsletter" onSubmit={handleNewsletter} aria-label="Newsletter signup">
              <label htmlFor="adv-footer-email">Homebuilding Guides &amp; Tips</label>
              <div className="adv-newsletter-row">
                <input
                  id="adv-footer-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-gold">Join</button>
              </div>
              {subscribed && (
                <small className="adv-subscribed" role="status">
                  ✓ Subscribed (placeholder form).
                </small>
              )}
            </form>
          </div>
        </div>

        {/* Giant Architectural Watermark */}
        <div className="adv-footer-watermark" aria-hidden="true">
          CREATIVE DESIGN
        </div>

        {/* 3. Bottom Bar */}
        <div className="adv-footer-divider adv-footer-divider--subtle" aria-hidden="true" />
        <div className="adv-footer-bottom">
          <span>© 2026 CREATIVE DESIGN &amp; Home Solution. All rights reserved.</span>
          <div className="adv-bottom-links">
            <Link to="/services/construction-cost-estimation">Cost Calculator</Link>
            <Link to="/view3d">3D Viewer</Link>
            <Link to="/contact">Book Consultation</Link>
            <button
              type="button"
              className="adv-top-pill"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
            >
              ↑ Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
