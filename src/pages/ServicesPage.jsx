import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import CostCalculatorSection from '../sections/CostCalculatorSection.jsx';
import BeforeAfterSlider from '../sections/BeforeAfterSlider.jsx';
import { PACKAGES, PAGE_HERO_IMAGES, SERVICES } from '../data/siteContent.js';
import '../css/pages/services.css';

const QUALITY_STANDARDS = [
  ['Structure & Steel', 'Fe-550D TMT bars, M20/M25 grade concrete mix and proper curing cycles for long-term durability.'],
  ['Waterproofing & Termite', 'Pre-construction anti-termite soil treatment and multi-coat elastomeric terrace/bathroom waterproofing.'],
  ['Electrical & Plumbing', 'Flame-retardant concealed copper wiring with MCB protection and leak-tested CPVC/SWR pipework.'],
  ['Interiors & Hardware', 'BWP grade marine plywood, calibrated quartz counters and soft-close architectural hardware.']
];

export default function ServicesPage() {
  const navigate = useNavigate();
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="services-hub-page">
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        eyebrow="Complete Home Building Solutions"
        title="End-to-End"
        accent="Home Solutions"
        subtitle="From Vastu-compliant architectural planning and photoreal 3D visualization to turnkey construction, modular kitchens and genuine material supply."
        image={PAGE_HERO_IMAGES.services}
        imageAlt="Modern residential architecture and construction services"
        nextBg="ink"
        primaryCta={{ label: 'Request Free Quote', to: '/contact' }}
        secondaryCta={{ label: 'Try Cost Calculator', to: '/services/construction-cost-estimation' }}
        highlights={[
          { value: '05', label: 'Core Specialised Services' },
          { value: '3D + BOQ', label: 'Clarity Before Construction' },
          { value: 'Turnkey', label: 'Single-Point Execution' }
        ]}
      />

      {/* Quick-Jump Service Dropdown Bar */}
      <div className="srv-jump-bar">
        <div className="w srv-jump-inner">
          <div className="srv-jump-copy">
            <span aria-hidden="true">◇</span>
            <strong>Jump directly to a service:</strong>
          </div>
          <div className="srv-jump-controls">
            <select
              aria-label="Select a service page"
              defaultValue=""
              onChange={(e) => {
                if (e.target.value) navigate(`/services/${e.target.value}`);
              }}
              className="srv-dropdown-select"
            >
              <option value="" disabled>Choose a service…</option>
              {SERVICES.map((srv, idx) => (
                <option key={srv.slug} value={srv.slug}>
                  0{idx + 1} · {srv.title}
                </option>
              ))}
            </select>
            <Link to="/services/construction-cost-estimation" className="btn btn-gold srv-jump-cta">
              Cost Calculator →
            </Link>
          </div>
        </div>
      </div>

      {/* Section 1: Sticky Side Index + Expanded Editorial Showcase with Dropdown Accordions */}
      <section id="services" className="sec dk services-page">
        <div className="w srv-adv-layout">
          {/* Left Sticky Directory */}
          <aside className="srv-sticky-index" aria-label="Services directory">
            <span className="eye">Directory · 01–05</span>
            <h2>Our Five <em>Disciplines</em></h2>
            <p>Click any service below to jump to its details, deliverables and FAQ dropdowns.</p>
            <nav className="srv-index-nav">
              {SERVICES.map((srv, idx) => (
                <a
                  key={srv.slug}
                  href={`#srv-${srv.slug}`}
                  className={`srv-index-link ${activeIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <span>0{idx + 1}</span>
                  <strong>{srv.title}</strong>
                </a>
              ))}
            </nav>
            <div className="srv-index-box">
              <strong>Need turnkey guidance?</strong>
              <p>Talk directly with Er. Dillip Ku. Mohanty about your plot &amp; budget.</p>
              <Link to="/contact" className="btn btn-gold">Book Consultation →</Link>
            </div>
          </aside>

          {/* Right Expanded Service Blocks */}
          <div className="srv-adv-stack">
            {SERVICES.map((srv, idx) => (
              <article
                id={`srv-${srv.slug}`}
                key={srv.slug}
                className="srv-adv-block"
                onMouseEnter={() => setActiveIdx(idx)}
              >
                <span className="srv-bg-num" aria-hidden="true">0{idx + 1}</span>
                <div className="srv-adv-media">
                  <img src={srv.image} alt={srv.imageAlt} loading="lazy" />
                  <span className="srv-adv-badge">{srv.icon} Service 0{idx + 1}</span>
                </div>
                <div className="srv-adv-content">
                  <span className="eye">{srv.eyebrow}</span>
                  <h3>{srv.title}</h3>
                  <p>{srv.intro}</p>
                  <ul className="chk">
                    {srv.benefits.map((b) => <li key={b}>{b}</li>)}
                  </ul>

                  {/* Dropdown Accordions for Deliverables, Steps & FAQs */}
                  <div className="srv-accordions">
                    <details className="srv-acc">
                      <summary>Deliverables &amp; Scope ({srv.deliverables.length})</summary>
                      <ul className="chk">
                        {srv.deliverables.map((d) => <li key={d}>{d}</li>)}
                      </ul>
                    </details>
                    <details className="srv-acc">
                      <summary>4-Step Execution Workflow</summary>
                      <ol className="srv-step-ol">
                        {srv.steps.map((s) => <li key={s}>{s}</li>)}
                      </ol>
                    </details>
                    <details className="srv-acc">
                      <summary>Quick FAQs ({srv.faqs.length})</summary>
                      <div className="srv-mini-faqs">
                        {srv.faqs.map(([q, a]) => (
                          <div key={q}>
                            <strong>{q}</strong>
                            <p>{a}</p>
                          </div>
                        ))}
                      </div>
                    </details>
                  </div>

                  <div className="srv-adv-actions">
                    <Link to={`/services/${srv.slug}`} className="btn btn-gold">
                      Open Full Service Page →
                    </Link>
                    <Link to="/contact" className="btn b2">Request Quote</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Engagement Packages */}
      <section className="sec lt">
        <div className="w">
          <div className="sec-head">
            <div>
              <span className="eye">Flexible Engagement</span>
              <h2>Choose How You <em>Build</em> With Us</h2>
            </div>
            <p>Whether you need architectural drawings only or full turnkey delivery, our scope is transparent from day one.</p>
          </div>

          <div className="pkg-grid">
            {PACKAGES.map((pkg) => (
              <article key={pkg.name} className={`pkg-card ${pkg.featured ? 'featured' : ''}`}>
                <span className="pkg-tag">{pkg.tag}</span>
                <h3>{pkg.name}</h3>
                <p>{pkg.summary}</p>
                <ul className="chk">
                  {pkg.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <Link className={`btn ${pkg.featured ? 'btn-gold' : 'b2'}`} to="/contact">
                  Discuss {pkg.name} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Material & Engineering Standards */}
      <section className="sec nv">
        <div className="w">
          <div className="sec-head">
            <div>
              <span className="eye">Specification Standards</span>
              <h2>Genuine Materials &amp; <em>Workmanship</em></h2>
            </div>
            <p>Every material brand and grade is documented in your agreement—never substituted silently on site.</p>
          </div>
          <div className="grid">
            {QUALITY_STANDARDS.map(([title, desc]) => (
              <article key={title} className="card">
                <span className="n">◈</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CostCalculatorSection />
      <BeforeAfterSlider />
    </div>
  );
}
