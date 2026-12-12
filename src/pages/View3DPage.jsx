import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { PAGE_HERO_IMAGES } from '../data/siteContent.js';
import { initViewer } from '../viewer3d.js';
import '../css/pages/view3d.css';

const VISUALIZATION_GALLERY = [
  ['Daylight Elevation', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80', 'Evaluate facade shadows, overhang depths and natural light balance.'],
  ['Dusk Architectural Lighting', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80', 'Preview warm soffit spots, boundary gate lights and glass reflections.'],
  ['Interior Space Flow', 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80', 'Check furniture clearance, sightlines and ceiling heights before execution.'],
  ['Modular Kitchen 3D', 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80', 'Finalise counter ergonomics, cabinet finishes and appliance points.']
];

const BENEFITS_3D = [
  ['01', 'Zero Facade Surprises', 'Approve balcony proportions, parapet lines and cladding textures before masonry begins.'],
  ['02', 'Avoid Costly Rework', 'Changing a window or pillar in 3D takes minutes; altering built brickwork costs lakhs.'],
  ['03', 'Accurate Material BOQ', '3D surfaces help quantify stone cladding, exterior paint and glazing quantities accurately.'],
  ['04', 'Family Alignment', 'Every family member can walk through the design visually and sign off with confidence.']
];

export default function View3DPage() {
  useEffect(() => initViewer(), []);

  return (
    <div className="view3d-hub-page">
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: '3D View' }]}
        eyebrow="Interactive 3D Visualization"
        title="See Your Home"
        accent="Before It Is Built"
        subtitle="Rotate, zoom, switch day/dusk lighting and inspect floor cutaways in our interactive 3D studio. Every project starts with a Vastu-planned 3D model."
        image={PAGE_HERO_IMAGES.view3d}
        imageAlt="Modern 3D architectural home visualization"
        nextBg="ink"
        primaryCta={{ label: 'Request Your 3D Design', to: '/contact' }}
        secondaryCta={{ label: 'View Completed Projects', to: '/projects' }}
        highlights={[
          { value: '360°', label: 'Interactive Orbit & Zoom' },
          { value: 'Day / Dusk', label: 'Real-Time Lighting Modes' },
          { value: 'Floor Cutaway', label: 'Inspect Interior Zoning' }
        ]}
      />

      {/* Section 1: Interactive Three.js Stage */}
      <section id="view3d" className="sec v3 view3d-page">
        <div className="w">
          <span className="eye">Interactive 3D Stage</span>
          <h2>Explore Sample <em>3D House Models</em></h2>
          <p className="view3d-intro">
            Drag to rotate, toggle Day / Dusk lighting, inspect wireframe geometry or hide the first floor to review the ground plan.
          </p>
          <div className="v3grid">
            <div>
              <div className="v3pick" id="v3pick"></div>
              <div className="v3st" id="v3st">
                <div className="v3bd" id="v3bd">Dusk View</div>
                <div className="v3ht">Drag to rotate</div>
              </div>
              <div className="v3ctl">
                {[['persp', 'Perspective'], ['front', 'Front'], ['side', 'Side'], ['top', 'Top']].map(([view, label]) => (
                  <button key={view} className="btn b2" data-v={view}>{label}</button>
                ))}
                <button className="btn b2" id="v3zi">Zoom +</button>
                <button className="btn b2" id="v3zo">Zoom −</button>
                <button className="btn b2" id="v3day">Day / Dusk</button>
                <button className="btn b2" id="v3wire">Wireframe</button>
                <button className="btn b2" id="v3fl">Hide First Floor</button>
                <button className="btn b2 on" id="v3spin">Auto-Rotate</button>
              </div>
            </div>
            <aside className="card">
              <span className="eye">Sample Design</span>
              <h2 id="v3nm">Modern G+1 Vastu Villa</h2>
              <dl id="v3sp"></dl>
              <p>Illustrative model. Your design is customised to your plot, budget and Vastu needs.</p>
              <Link className="btn b1" to="/contact">Get My 3D Design →</Link>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Photoreal 3D Render Showcase */}
      <section className="sec lt">
        <div className="w">
          <div className="sec-head">
            <div>
              <span className="eye">Visualization Deliverables</span>
              <h2>What You Review <em>Before</em> Site Work</h2>
            </div>
            <p>Beyond interactive massing, we deliver high-resolution exterior and interior renders for material sign-off.</p>
          </div>
          <div className="feature-grid">
            {VISUALIZATION_GALLERY.map(([title, img, desc]) => (
              <article key={title} className="feature-card">
                <div className="feature-media">
                  <img src={img} alt={title} loading="lazy" />
                  <span className="feature-media-badge">3D Render</span>
                </div>
                <div className="feature-body">
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Why 3D Saves Money */}
      <section className="sec nv">
        <div className="w">
          <div className="sec-head">
            <div>
              <span className="eye">Smart Planning</span>
              <h2>Why 3D Design <em>Protects</em> Your Budget</h2>
            </div>
          </div>
          <div className="grid">
            {BENEFITS_3D.map(([num, title, desc]) => (
              <article key={title} className="card">
                <span className="n">{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
