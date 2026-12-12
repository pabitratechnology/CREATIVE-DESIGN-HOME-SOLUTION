import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ARTICLES,
  PACKAGES,
  PROJECTS,
  PROJECT_CATEGORIES,
  SERVICE_CARDS,
  SERVICES,
  TESTIMONIALS
} from '../data/siteContent.js';
import '../css/sections/homeShowcase.css';

const PROCESS_STEPS = [
  ['01', 'Vastu & Planning', 'Plot analysis, setbacks & Vastu zoning aligned to your lifestyle.'],
  ['02', '3D & BOQ Estimate', 'Approve exterior elevations & itemised costs before breaking ground.'],
  ['03', 'Material & Civil', 'Genuine branded steel, cement & supervised RCC construction.'],
  ['04', 'MEP & Interiors', 'Concealed electrical, plumbing, precision tiling & modular kitchens.'],
  ['05', 'Handover & Care', 'Waterproofing, snag audits & complete post-handover guidance.']
];

export default function HomeMiddleSections() {
  const [activeService, setActiveService] = useState(0);
  const [projectCat, setProjectCat] = useState('All');
  const [activeStep, setActiveStep] = useState(0);
  const [activePkg, setActivePkg] = useState(1);
  const [activeQuote, setActiveQuote] = useState(0);

  const currentSrv = SERVICE_CARDS[activeService];
  const currentSrvMeta = SERVICES[activeService];
  const filteredProjects = PROJECTS.filter(
    (item) => projectCat === 'All' || item[0] === projectCat
  ).slice(0, 4);
  const currentStep = PROCESS_STEPS[activeStep];
  const currentPkg = PACKAGES[activePkg];
  const currentQuote = TESTIMONIALS[activeQuote];

  return (
    <div className="hm-root">
      {/* 1. COMPLETE CAPABILITIES — Interactive Split Directory & Live Photo Stage */}
      <section className="hm-sec hm-ink">
        <div className="w hm-container">
          <div className="hm-head">
            <div>
              <span className="hm-eyebrow">Complete Capabilities</span>
              <h2>Five Integrated <em>Home Solutions</em></h2>
            </div>
            <p>Select any discipline to explore deliverables, process steps, FAQs and our interactive cost tools.</p>
          </div>

          <div className="hm-srv-split">
            <div className="hm-srv-list" role="tablist" aria-label="Service disciplines">
              {SERVICE_CARDS.map(([title, icon], idx) => {
                const isActive = idx === activeService;
                return (
                  <button
                    key={title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`hm-srv-row ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveService(idx)}
                    onClick={() => setActiveService(idx)}
                  >
                    <span className="hm-srv-num">0{idx + 1}</span>
                    <span className="hm-srv-row-title">{title}</span>
                    <span className="hm-srv-row-icon" aria-hidden="true">{icon}</span>
                  </button>
                );
              })}
              <div className="hm-srv-all-link">
                <Link to="/services" className="btn b2">View All Services &amp; Specifications →</Link>
              </div>
            </div>

            <div className="hm-srv-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService}
                  className="hm-srv-preview"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="hm-srv-photo">
                    <img src={currentSrv[3]} alt={currentSrv[0]} loading="lazy" />
                    <span className="hm-srv-pill">0{activeService + 1} · {currentSrv[1]}</span>
                  </div>
                  <div className="hm-srv-detail">
                    <h3>{currentSrv[0]}</h3>
                    <ul className="hm-check-list">
                      {currentSrv[2].map((pt) => <li key={pt}>{pt}</li>)}
                    </ul>
                    <Link to={`/services/${currentSrvMeta.slug}`} className="btn btn-gold">
                      Explore service →
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED PORTFOLIO — Horizontal Architectural Filmstrip */}
      <section className="hm-sec hm-ivory">
        <div className="w hm-container">
          <div className="hm-head hm-head-light">
            <div>
              <span className="hm-eyebrow hm-eyebrow-bronze">Featured Portfolio</span>
              <h2>Spaces That Define <em>Excellence</em></h2>
            </div>
            <div className="hm-filter-row" role="tablist" aria-label="Portfolio filter">
              {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={cat === projectCat}
                  className={`hm-filter-btn ${cat === projectCat ? 'is-active' : ''}`}
                  onClick={() => setProjectCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="hm-filmstrip">
            {filteredProjects.map((proj) => (
              <Link key={proj[1]} to="/projects" className="hm-plate">
                <div className="hm-plate-img">
                  <img src={proj[7]} alt={proj[1]} loading="lazy" />
                  <span className="hm-plate-cat">{proj[0]} · {proj[2]}</span>
                </div>
                <div className="hm-plate-meta">
                  <div>
                    <h3>{proj[1]}</h3>
                    <p>{proj[3]} · {proj[4]}</p>
                  </div>
                  <span className="hm-plate-arrow" aria-hidden="true">↗</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="hm-center-action">
            <Link to="/projects" className="btn btn-gold">Explore Complete Portfolio →</Link>
          </div>
        </div>
      </section>

      {/* 3. HOW WE WORK — Interactive Vertical Editorial Stepper */}
      <section className="hm-sec hm-slate">
        <div className="w hm-container">
          <div className="hm-head">
            <div>
              <span className="hm-eyebrow">How We Work</span>
              <h2>From First Sketch to <em>Key Handover</em></h2>
            </div>
            <Link to="/process" className="btn b2">Full Process Details →</Link>
          </div>

          <div className="hm-step-split">
            <div className="hm-step-display">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep[0]}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="hm-step-watermark">{currentStep[0]}</span>
                  <h3>{currentStep[1]}</h3>
                  <p>{currentStep[2]}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="hm-step-rail" role="tablist" aria-label="Execution process stages">
              {PROCESS_STEPS.map(([num, title, desc], idx) => (
                <button
                  key={num}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeStep}
                  className={`hm-step-item ${idx === activeStep ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                >
                  <span className="hm-step-dot">{num}</span>
                  <div>
                    <strong>{title}</strong>
                    <small>{desc}</small>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE PLANNING TOOLS — Alternating Full-Width Editorial Bands */}
      <section className="hm-sec hm-ivory">
        <div className="w hm-container">
          <div className="hm-head hm-head-light">
            <div>
              <span className="hm-eyebrow hm-eyebrow-bronze">Interactive Planning Tools</span>
              <h2>Plan Smarter <em>Before</em> You Build</h2>
            </div>
            <p>Explore your elevation in real-time 3D and generate a structured construction budget PDF in minutes.</p>
          </div>

          <div className="hm-tool-band">
            <div className="hm-tool-media">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=85"
                alt="Interactive 3D architectural studio"
                loading="lazy"
              />
              <span className="hm-plate-cat">WebGL 360° Live</span>
            </div>
            <div className="hm-tool-copy">
              <span className="hm-eyebrow hm-eyebrow-bronze">Interactive 3D Studio</span>
              <h3>Rotate &amp; Inspect Your Home in 3D</h3>
              <p>Switch Day / Dusk lighting, wireframe mode, camera angles and floor cutaways right in your browser.</p>
              <ul className="hm-check-list hm-check-light">
                <li>Real-time perspective, front, side &amp; top views</li>
                <li>Inspect ground floor layout with roof cutaway</li>
              </ul>
              <Link to="/view3d" className="btn btn-gold">Launch 3D House Viewer →</Link>
            </div>
          </div>

          <div className="hm-tool-band hm-tool-band--reverse">
            <div className="hm-tool-media">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1100&q=85"
                alt="Smart construction budget planner"
                loading="lazy"
              />
              <span className="hm-plate-cat">Instant PDF Export</span>
            </div>
            <div className="hm-tool-copy">
              <span className="hm-eyebrow hm-eyebrow-bronze">Smart Budget Planner</span>
              <h3>Estimate Construction Cost &amp; Download PDF</h3>
              <p>Enter your built-up area, floors and finish grade to receive a transparent itemised cost breakdown.</p>
              <ul className="hm-check-list hm-check-light">
                <li>Compare economy, standard &amp; luxury material tiers</li>
                <li>Download a clean shareable estimate PDF</li>
              </ul>
              <Link to="/services/construction-cost-estimation" className="btn btn-gold">Open Cost Calculator →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TRANSPARENT BUILD PACKAGES — Sleek Tabbed Specification View */}
      <section className="hm-sec hm-ink">
        <div className="w hm-container">
          <div className="hm-head">
            <div>
              <span className="hm-eyebrow">Flexible Engagement</span>
              <h2>Transparent <em>Build Packages</em></h2>
            </div>
            <p>Choose drawings-only, full turnkey construction or bespoke modular interiors tailored to your plot.</p>
          </div>

          <div className="hm-pkg-tabs" role="tablist" aria-label="Build packages">
            {PACKAGES.map((pkg, idx) => (
              <button
                key={pkg.name}
                type="button"
                role="tab"
                aria-selected={idx === activePkg}
                className={`hm-pkg-tab ${idx === activePkg ? 'is-active' : ''}`}
                onClick={() => setActivePkg(idx)}
              >
                <small>{pkg.tag}</small>
                <strong>{pkg.name}</strong>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPkg.name}
              className="hm-pkg-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
            >
              <div className="hm-pkg-left">
                <span className="hm-plate-cat">{currentPkg.tag}</span>
                <h3>{currentPkg.name}</h3>
                <p>{currentPkg.summary}</p>
                <Link to="/contact" className="btn btn-gold">Discuss Package →</Link>
              </div>
              <ul className="hm-pkg-list">
                {currentPkg.items.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 6. HOMEOWNER STORIES — Dramatic Single-Stage Quote Showcase */}
      <section className="hm-sec hm-slate">
        <div className="w hm-container hm-quote-stage">
          <span className="hm-eyebrow">Homeowner Stories</span>
          <h2>Trusted by Families <em>Across Odisha</em></h2>
          <div className="hm-stars" aria-label="5 out of 5 stars">★★★★★</div>

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={currentQuote.author}
              className="hm-quote-big"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              “{currentQuote.quote}”
            </motion.blockquote>
          </AnimatePresence>

          <div className="hm-quote-authors" role="tablist" aria-label="Select homeowner story">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.author}
                type="button"
                role="tab"
                aria-selected={idx === activeQuote}
                className={`hm-author-btn ${idx === activeQuote ? 'is-active' : ''}`}
                onClick={() => setActiveQuote(idx)}
              >
                <strong>{item.author}</strong>
                <span>{item.location}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOMEOWNER JOURNAL — Clean Magazine List Rows */}
      <section className="hm-sec hm-ivory">
        <div className="w hm-container">
          <div className="hm-head hm-head-light">
            <div>
              <span className="hm-eyebrow hm-eyebrow-bronze">Homeowner Journal</span>
              <h2>Ideas. Guides. <em>Inspiration.</em></h2>
            </div>
            <Link to="/insights" className="btn btn-gold">Browse All Guides →</Link>
          </div>

          <div className="hm-journal-rows">
            {ARTICLES.slice(0, 3).map(([tag, title, excerpt, img, readTime]) => (
              <Link key={title} to="/insights" className="hm-journal-row">
                <div className="hm-journal-thumb">
                  <img src={img} alt={title} loading="lazy" />
                </div>
                <div className="hm-journal-text">
                  <span className="hm-journal-tag">{tag} · {readTime}</span>
                  <h3>{title}</h3>
                  <p>{excerpt.slice(0, 140)}…</p>
                </div>
                <span className="hm-journal-go">Read guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
