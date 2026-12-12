import { lazy, Suspense, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { SERVICES } from '../data/siteContent.js';
import '../css/pages/services.css';

const Calculator = lazy(() => import('./Calculator.jsx'));

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = SERVICES.find((item) => item.slug === slug);

  useEffect(() => {
    if (!service) return;
    document.title = service.metaTitle;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.name = 'description';
      document.head.appendChild(description);
    }
    description.content = service.metaDescription;
    return () => {
      document.title = 'CREATIVE DESIGN & Home Solution';
      description.content = 'Vastu-compliant home planning, 3D design, construction and interiors by CREATIVE DESIGN & Home Solution.';
    };
  }, [service]);

  if (!service) {
    return (
      <section className="sec lt">
        <div className="w">
          <span className="eye">Service not found</span>
          <h1>We couldn’t find that service.</h1>
          <Link className="btn btn-gold" to="/services">Browse all services</Link>
        </div>
      </section>
    );
  }

  const related = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <div className="service-page">
      <PageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title }
        ]}
        eyebrow={service.eyebrow}
        title={service.title}
        accent="in Odisha"
        subtitle={service.intro}
        image={service.image}
        imageAlt={service.imageAlt}
        nextBg={service.slug === 'construction-cost-estimation' ? 'ink' : 'ivory'}
        primaryCta={{ label: 'Request a Free Consultation', to: '/contact' }}
        secondaryCta={{ label: 'WhatsApp Us', href: 'https://wa.me/917978032577' }}
      />

      {/* Sticky Sub-Page Switcher Dropdown Bar */}
      <div className="srv-jump-bar">
        <div className="w srv-jump-inner">
          <div className="srv-jump-links">
            <a href="#srv-overview">Overview</a>
            <a href="#srv-scope">Scope</a>
            <a href="#srv-steps">Steps</a>
            <a href="#srv-faq">FAQs</a>
          </div>
          <div className="srv-jump-controls">
            <select
              aria-label="Switch to another service"
              value={service.slug}
              onChange={(e) => navigate(`/services/${e.target.value}`)}
              className="srv-dropdown-select"
            >
              {SERVICES.map((srv, idx) => (
                <option key={srv.slug} value={srv.slug}>
                  0{idx + 1} · {srv.title}
                </option>
              ))}
            </select>
            <Link to="/services" className="btn b2 srv-jump-cta">All Services</Link>
          </div>
        </div>
      </div>

      {service.slug === 'construction-cost-estimation' && (
        <Suspense fallback={<p className="calculator-loading" role="status">Loading construction calculator…</p>}>
          <Calculator />
        </Suspense>
      )}

      <section id="srv-overview" className="sec lt service-overview">
        <div className="w service-columns">
          <div>
            <span className="eye">Designed Around Your Project</span>
            <h2>Plan with clarity. Build with <em>confidence.</em></h2>
            <p>{service.detail}</p>
            <Link className="btn btn-gold" to="/contact">Discuss Your Project →</Link>
          </div>
          <div className="service-panel">
            <span className="service-panel-label">What this service supports</span>
            <ul className="chk">{service.benefits.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="srv-scope" className="sec dk">
        <div className="w">
          <span className="eye">Our Scope</span>
          <h2>What’s included in your <em>service</em></h2>
          <div className="grid service-deliverables">
            {service.deliverables.map((item, index) => (
              <article className="card" key={item}>
                <span className="service-count">0{index + 1}</span>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="srv-steps" className="sec lt">
        <div className="w">
          <span className="eye">Simple, Clear Steps</span>
          <h2>From first conversation to <em>finished work</em></h2>
          <div className="service-steps">
            {service.steps.map((item, index) => (
              <div className="service-step" key={item}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="srv-faq" className="sec dk">
        <div className="w service-faq">
          <div>
            <span className="eye">Homeowner Questions</span>
            <h2>Frequently asked <em>questions</em></h2>
            <p>Have a question about scope, budget or timing? Talk with us about your plot and project requirements.</p>
            <Link className="btn btn-gold" to="/contact">Ask About Your Project →</Link>
          </div>
          <div className="service-faq-list">
            {service.faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec lt">
        <div className="w">
          <span className="eye">Explore More</span>
          <h2>More home building <em>services</em></h2>
          <div className="grid service-related">
            {related.map((item) => (
              <Link className="card" to={'/services/' + item.slug} key={item.slug}>
                <span className="n">{item.icon}</span>
                <h3>{item.title}</h3>
                <span className="service-link">View service <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
