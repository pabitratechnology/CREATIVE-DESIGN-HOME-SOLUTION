import { Link } from 'react-router-dom';
import HeroSection from '../sections/HeroSection.jsx';
import HomeMiddleSections from '../sections/HomeMiddleSections.jsx';
import CostCalculatorSection from '../sections/CostCalculatorSection.jsx';
import VastuCompassSection from '../sections/VastuCompassSection.jsx';
import BeforeAfterSlider from '../sections/BeforeAfterSlider.jsx';
import TestimonialsCarousel from '../sections/TestimonialsCarousel.jsx';
import '../css/pages/home.css';

const MARQUEE_ITEMS = [
  'Vastu House Planning',
  'Photoreal 3D Elevations',
  'Itemised BOQ Estimates',
  'Turnkey RCC Construction',
  'Modular Kitchen Design',
  'Waterproofing & Anti-Termite',
  'Electrical & Plumbing MEP',
  'Genuine Material Supply'
];

export default function HomePage() {
  return (
    <div className="home-page">
      {/* 1. Upgraded Architectural Hero Section */}
      <HeroSection />

      {/* 2. Sleek Capabilities Marquee Ribbon */}
      <div id="home-next" className="hp-marquee" aria-label="Key capabilities" style={{ marginTop: 0 }}>
        <div className="hp-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="hp-marquee-item">
              <i aria-hidden="true">◇</i> {item}
            </span>
          ))}
        </div>
      </div>

      {/* 3. Editorial Studio Manifesto & Dual-Image Collage */}
      <section className="sec lt hp-editorial">
        <div className="w hp-editorial-grid">
          <div className="hp-editorial-copy">
            <span className="eye">Engineering-Led Architecture</span>
            <h2>Built Around <em>Clarity</em>, Crafted for Generations.</h2>
            <p className="hp-editorial-lead">
              Most homeowners juggle separate architects, estimators, contractors and material vendors.
              We unite every stage under one accountable engineering team so your budget, Vastu layout
              and structural quality never drift apart.
            </p>
            <div className="hp-stat-grid">
              <div className="hp-stat-box">
                <strong>100%</strong>
                <span>Vastu-verified residential floor plans</span>
              </div>
              <div className="hp-stat-box">
                <strong>5-Stage</strong>
                <span>Documented quality &amp; curing audits</span>
              </div>
              <div className="hp-stat-box">
                <strong>1 Lead</strong>
                <span>Single-point engineering accountability</span>
              </div>
              <div className="hp-stat-box">
                <strong>Odisha</strong>
                <span>Cuttack, Bhubaneswar, Puri &amp; beyond</span>
              </div>
            </div>
            <div className="hp-editorial-actions">
              <Link className="btn b1" to="/about">About Our Studio →</Link>
              <Link className="btn b2 hp-btn-dark-outline" to="/contact">Book Free Site Talk</Link>
            </div>
          </div>

          <div className="hp-collage">
            <figure className="hp-collage-main">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85"
                alt="Completed contemporary villa exterior at dusk"
                loading="lazy"
              />
            </figure>
            <figure className="hp-collage-sub">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85"
                alt="Warm modern living room interior"
                loading="lazy"
              />
            </figure>
            <div className="hp-collage-badge">
              <span className="eye">Principal Engineer</span>
              <strong>Er. Dillip Ku. Mohanty</strong>
              <small>Direct Supervision · Plan to Handover</small>
            </div>
          </div>
        </div>
      </section>

      {/* 4–10. Brand-New Interactive Architectural Monograph Sections */}
      <HomeMiddleSections />

      {/* Interactive Planning & Showcase Add-ons */}
      <CostCalculatorSection />
      <VastuCompassSection />
      <BeforeAfterSlider />
      <TestimonialsCarousel />

      {/* 11. Final Full-Width Consultation Banner */}
      <section className="hp-final-cta">
        <div className="hp-final-cta-bg" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
            alt=""
            loading="lazy"
          />
        </div>
        <div className="w hp-final-cta-inner">
          <span className="eye">Ready to Begin?</span>
          <h2>Turn Your Plot Into a <em>Timeless</em> Home.</h2>
          <p>
            Share your plot dimensions, preferred Vastu orientation and project timeline. Get a free initial consultation
            and transparent guidance from Er. Dillip Ku. Mohanty.
          </p>
          <div className="hp-final-cta-actions">
            <Link className="btn btn-gold" to="/contact">Start Your Project →</Link>
            <a className="btn b2" href="tel:+917978032577">Call +91 79780 32577</a>
            <a className="btn b2" href="https://wa.me/917978032577" target="_blank" rel="noopener noreferrer">
              WhatsApp Chat
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
