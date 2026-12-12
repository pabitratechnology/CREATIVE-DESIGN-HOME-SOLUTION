import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import VastuCompassSection from '../sections/VastuCompassSection.jsx';
import { PAGE_HERO_IMAGES } from '../data/siteContent.js';
import '../css/pages/about.css';

const CORE_VALUES = [
  ['◇', 'Vastu-Aligned Layouts', 'Every entrance, kitchen, pooja zone and master suite is planned with Vastu principles integrated naturally into modern architecture.'],
  ['▣', 'Civil Engineering Precision', 'Foundation depth, column grid, slab reinforcement and curing schedules are overseen with strict civil engineering standards.'],
  ['△', 'Transparent BOQ Costing', 'Receive itemised material and labour estimates before construction begins so your budget stays predictable.'],
  ['◈', 'Genuine Material Supply', 'Branded steel, OPC/PPC cement, CPVC/SWR piping, copper wiring and waterproofing chemicals sourced with full accountability.'],
  ['⚡', 'Coordinated MEP & Finishes', 'Electrical conduits, plumbing pressure lines and precision tile alignment are planned together to avoid rework.'],
  ['⌂', 'Post-Handover Support', 'Complete documentation, anti-termite & waterproofing coverage and ongoing guidance after you move in.']
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        eyebrow="About & Engineering Leadership"
        title="Engineering Precision Meets"
        accent="Creative Home Solutions"
        subtitle="CREATIVE DESIGN & Home Solution is an engineering-led residential design and turnkey construction practice in Odisha, guided personally by Er. Dillip Ku. Mohanty."
        image={PAGE_HERO_IMAGES.about}
        imageAlt="Architectural studio blueprints and drafting workspace"
        objectPosition="right center"
        showFounderCard
        primaryCta={{ label: 'Book a Consultation', to: '/contact' }}
        secondaryCta={{ label: 'Explore Our Projects', to: '/projects' }}
        highlights={[
          { value: '100%', label: 'Vastu-Verified Plans' },
          { value: 'Turnkey', label: 'Blueprint to Handover' },
          { value: 'Itemised', label: 'Transparent BOQ Estimates' },
          { value: 'Odisha', label: 'Cuttack · Bhubaneswar · Puri' }
        ]}
      />

      {/* Section 1: Studio Story & Visual */}
      <section className="sec lt">
        <div className="w row">
          <div>
            <span className="eye">Our Studio Philosophy</span>
            <h2>Built Around <em>Clarity</em>, Not Guesswork</h2>
            <p>
              Homebuilding often becomes stressful when design, estimation, labour and material supply are split across
              disconnected vendors. We solve that by bringing Vastu architecture, 3D visualization, civil construction,
              interiors and material supply under one accountable engineering roof.
            </p>
            <p>
              Whether you are planning a compact 25×45 family home or a bespoke 40×60 luxury duplex, our goal remains the same:
              deliver a structurally sound, Vastu-balanced and timeless home on an honest budget.
            </p>
            <div className="badges">
              {[
                ['◆', 'Precision Engineering'],
                ['◇', 'Vastu Integration'],
                ['△', 'Transparent Estimates'],
                ['◈', 'Genuine Materials']
              ].map(([icon, label]) => (
                <div key={label}><b>{icon}</b>{label}</div>
              ))}
            </div>
          </div>
          <figure className="about-studio-photo">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=85"
              alt="Completed contemporary residential home exterior"
              loading="lazy"
            />
            <figcaption>Turnkey residential architecture crafted for Odisha families</figcaption>
          </figure>
        </div>
      </section>

      {/* Section 2: Leadership Spotlight */}
      <section className="sec about-leadership">
        <div className="w ar">
          <div className="ap">
            <span>DM</span>
            <small>Er. Dillip Ku. Mohanty</small>
            <p className="ap-role">Proprietor &amp; Principal Civil Engineer</p>
          </div>
          <div>
            <span className="eye">Meet the Architect &amp; Engineer</span>
            <h2>Led by <em>Er. Dillip Ku. Mohanty</em></h2>
            <p>
              Every floor plan, 3D elevation, cost estimate and construction site is guided personally—combining
              civil engineering discipline with practical residential design.
            </p>
            <div className="apl">
              {[
                ['◇', 'Vastu-Aligned Planning', 'Layouts and entrances planned with Vastu from day one.'],
                ['▣', 'Civil Engineering Precision', 'Structural thinking behind every design decision.'],
                ['△', 'Accurate Cost Estimation', 'Clear, itemised numbers before construction begins.'],
                ['◈', 'Turnkey Responsibility', 'One accountable lead for design, build and materials.']
              ].map(([icon, title, description]) => (
                <div key={title}><b><i>{icon}</i>{title}</b>{description}</div>
              ))}
            </div>
            <p className="apr">
              Every home is checked for Vastu, costed before work starts, and built under direct engineering supervision.
            </p>
            <div className="about-actions">
              <a className="btn b1" href="tel:+917978032577">Call Er. Dillip</a>
              <a className="btn b2" href="https://wa.me/917978032577" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <Link className="btn b2" to="/contact">Book a Consultation</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Six Pillars of Quality */}
      <section className="sec iv">
        <div className="w">
          <div className="sec-head">
            <div>
              <span className="eye">Why Families Choose Us</span>
              <h2>Six Pillars of <em>Engineering</em> Trust</h2>
            </div>
            <p>Standards we uphold on every residential site—from foundation excavation to final painting.</p>
          </div>
          <div className="grid">
            {CORE_VALUES.map(([icon, title, desc]) => (
              <article key={title} className="card">
                <span className="n">{icon}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <VastuCompassSection />

      {/* Section 4: CTA Band */}
      <section className="cta-band">
        <div className="w cta-band-box">
          <div>
            <span className="eye">Next Step</span>
            <h2>Have a Plot in Mind? Let’s Plan It Together.</h2>
            <p>Explore our turnkey services or request a personalised Vastu &amp; cost consultation.</p>
          </div>
          <div>
            <Link className="btn b1" to="/services">Explore Services →</Link>
            <Link className="btn b2" to="/contact">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
