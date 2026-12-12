import { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../components/Modal.jsx';
import PageHero from '../components/PageHero.jsx';
import { ARTICLES, PAGE_HERO_IMAGES } from '../data/siteContent.js';
import '../css/pages/insights.css';

const CHECKLIST = [
  'Verify plot dimensions, road width and municipal setback rules before sketching.',
  'Decide main entrance, kitchen (Agni) and pooja zones with Vastu early.',
  'Approve a 3D front elevation before foundation marking to avoid facade rework.',
  'Insist on an itemised BOQ estimate rather than vague per-sq-ft verbal quotes.',
  'Plan anti-termite soil treatment and terrace waterproofing at structural stage.',
  'Map electrical switchboards and modular kitchen plumbing points before plastering.'
];

const CATEGORIES = ['All', 'Planning', 'Protection', 'Interiors', 'Cost & Materials'];

export default function InsightsPage() {
  const [article, setArticle] = useState(null);
  const [category, setCategory] = useState('All');

  const filtered = ARTICLES.filter(item => category === 'All' || item[0] === category);

  return (
    <div className="insights-hub-page">
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Insights' }]}
        eyebrow="Homeowner Knowledge Hub"
        title="Ideas. Trends."
        accent="Inspiration."
        subtitle="Practical engineering and architectural guides to help Odisha homeowners plan Vastu layouts, control budgets and choose durable materials."
        image={PAGE_HERO_IMAGES.insights}
        imageAlt="Modern sunlit architectural living room interior"
        nextBg="ink"
        primaryCta={{ label: 'Ask an Engineer', to: '/contact' }}
        secondaryCta={{ label: 'Try Cost Calculator', to: '/services/construction-cost-estimation' }}
        highlights={[
          { value: '6 Guides', label: 'Vastu, Cost & Interiors' },
          { value: 'Checklist', label: 'Pre-Construction Ready' }
        ]}
      />

      {/* Section 1: Filterable Articles */}
      <section id="insights" className="sec dk insights-page">
        <div className="w">
          <div className="sec-head">
            <div>
              <span className="eye">Editorial Guides</span>
              <h2>Essential Reading for <em>Homebuilders</em></h2>
            </div>
            <div className="pills" role="tablist" aria-label="Article categories">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  type="button"
                  className={'pill pill-dark' + (cat === category ? ' on' : '')}
                  onClick={() => setCategory(cat)}
                >
                  {cat.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="feature-grid">
            {filtered.map(item => (
              <article key={item[1]} className="feature-card">
                <div className="feature-media">
                  <img src={item[3]} alt={item[1]} loading="lazy" />
                  <span className="feature-media-badge">{item[0]} · {item[4]}</span>
                </div>
                <div className="feature-body">
                  <h3>{item[1]}</h3>
                  <p>{item[2].slice(0, 126)}…</p>
                  <button type="button" className="btn b2" onClick={() => setArticle(item)}>
                    Read Guide →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {article && (
          <Modal onClose={() => setArticle(null)}>
            <div className="modal-project-photo">
              <img src={article[3]} alt={article[1]} />
            </div>
            <span className="eye">{article[0]} · {article[4]}</span>
            <h2>{article[1]}</h2>
            <p>{article[2]}</p>
            <Link className="btn b1" to="/contact" onClick={() => setArticle(null)}>
              Discuss This With Our Team →
            </Link>
          </Modal>
        )}
      </section>

      {/* Section 2: Pre-Construction Checklist */}
      <section className="sec lt">
        <div className="w row">
          <div>
            <span className="eye">Before You Break Ground</span>
            <h2>6-Point <em>Pre-Construction</em> Checklist</h2>
            <p>Follow these six engineering checkpoints before hiring a contractor or ordering your first truck of bricks.</p>
            <Link className="btn b1" to="/contact">Request Site &amp; Plan Review →</Link>
          </div>
          <div className="service-panel">
            <ul className="chk">
              {CHECKLIST.map(point => <li key={point}>{point}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
