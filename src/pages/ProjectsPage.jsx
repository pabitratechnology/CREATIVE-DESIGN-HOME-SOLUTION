import { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../components/Modal.jsx';
import PageHero from '../components/PageHero.jsx';
import BeforeAfterSlider from '../sections/BeforeAfterSlider.jsx';
import { PAGE_HERO_IMAGES, PROJECTS, PROJECT_CATEGORIES } from '../data/siteContent.js';
import '../css/pages/projects.css';

export default function ProjectsPage() {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const projects = PROJECTS.map((project, index) => [project, index]).filter(
    ([project]) => category === 'All' || project[0] === category
  );

  return (
    <div className="projects-hub-page">
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
        eyebrow="Architectural Portfolio"
        title="Spaces That Define"
        accent="Excellence"
        subtitle="Explore Vastu-planned duplexes, photoreal 3D elevations and bespoke modular kitchens across Cuttack, Bhubaneswar and Puri."
        image={PAGE_HERO_IMAGES.projects}
        imageAlt="Modern luxury residential villa exterior"
        primaryCta={{ label: 'Discuss Your Project', to: '/contact' }}
        secondaryCta={{ label: 'Explore 3D Viewer', to: '/view3d' }}
        highlights={[
          { value: '6+', label: 'Featured Showcase Works' },
          { value: '100%', label: 'Vastu-Verified Orientations' },
          { value: '3D + MEP', label: 'Integrated Execution' }
        ]}
      />

      {/* Section 1: Interactive Filterable Gallery */}
      <section id="projects" className="sec lt projects-page">
        <div className="w split">
          <div>
            <span className="eye">Filter Portfolio</span>
            <h2>Curated Residential <em>Works</em></h2>
            <p>Select a category to filter our residential builds, 3D exterior elevations and interior suites. Click any card for full plot, Vastu and material specifications.</p>
            <div className="pills" role="tablist" aria-label="Project categories">
              {PROJECT_CATEGORIES.map(item => (
                <button
                  key={item}
                  type="button"
                  className={'pill' + (item === category ? ' on' : '')}
                  onClick={() => setCategory(item)}
                >
                  {item.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="project-side-note">
              <strong>Want to see a home in 3D?</strong>
              <p>Rotate our interactive 3D house models before you finalise your elevation.</p>
              <Link className="btn b2" to="/view3d">Open 3D House Viewer →</Link>
            </div>
          </div>

          <div className="bento">
            {projects.map(([project, index], position) => (
              <div key={index} className={'img' + (position === 0 ? ' big' : '')}>
                <img src={project[7]} alt={project[1]} loading="lazy" />
                <div>
                  <small>{project[0]} · {project[2]} · {project[3]}</small>
                  {project[1]}
                </div>
                <button
                  type="button"
                  className="arr"
                  aria-label={'View ' + project[1]}
                  onClick={() => setSelected(project)}
                >
                  ↗
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Featured Case Study */}
      <section className="sec dk">
        <div className="w row">
          <figure className="case-study-photo">
            <img
              src={PROJECTS[0][7]}
              alt="Modern Villa Elevation in Cuttack"
              loading="lazy"
            />
          </figure>
          <div>
            <span className="eye">Case Study · Cuttack</span>
            <h2>40 × 60 ft East-Facing <em>Vastu Villa</em></h2>
            <p>
              Designed for a multi-generational family, this G+1 residence balances an East-facing Vastu entrance with
              generous cross-ventilation, shaded sit-out balconies and a clean stone-and-glass contemporary facade.
            </p>
            <ul className="chk">
              <li>Complete Vastu zoning for pooja, Agni-corner kitchen and master suite</li>
              <li>Photoreal 3D elevation approved prior to foundation marking</li>
              <li>Itemised BOQ estimate preventing mid-construction budget drift</li>
              <li>Terrace waterproofing &amp; concealed MEP integrated during slab work</li>
            </ul>
            <div style={{ marginTop: 22 }}>
              <Link className="btn b1" to="/contact">Plan a Similar Home →</Link>
            </div>
          </div>
        </div>
      </section>

      <BeforeAfterSlider />

      {/* Modal for quick project specs */}
      {selected && (
        <Modal onClose={() => setSelected(null)}>
          <div className="modal-project-photo">
            <img src={selected[7]} alt={selected[1]} />
          </div>
          <span className="eye">{selected[0]} · {selected[2]}</span>
          <h2>{selected[1]}</h2>
          <p>{selected[8]}</p>
          <dl>
            <dt>Plot / Area</dt><dd>{selected[3]}</dd>
            <dt>Vastu Orientation</dt><dd>{selected[4]}</dd>
            <dt>Scope of Work</dt><dd>{selected[5]}</dd>
            <dt>Materials Used</dt><dd>{selected[6]}</dd>
          </dl>
          <Link className="btn b1" to="/contact" onClick={() => setSelected(null)}>
            Request Similar Design →
          </Link>
        </Modal>
      )}
    </div>
  );
}
