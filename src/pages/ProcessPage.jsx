import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import TrackBuildSection from '../sections/TrackBuildSection.jsx';
import { PAGE_HERO_IMAGES } from '../data/siteContent.js';
import '../css/pages/process.css';

const STEPS = [
  {
    title: 'Vastu & Planning',
    description: 'We begin with your requirements, plot dimensions, setback norms and Vastu room zoning.',
    image: 'photo-1503387762-592deb58ef4e',
    alt: 'Architectural plans and drawings on a desk'
  },
  {
    title: '3D Design & Estimate',
    description: 'Visualize your future home with 3D elevations and a transparent itemised BOQ estimate.',
    image: 'photo-1600607687920-4e2a09cf159d',
    alt: 'Contemporary home design with considered finishes'
  },
  {
    title: 'Material & Civil Build',
    description: 'From foundation to RCC slab, we coordinate genuine materials and skilled workmanship.',
    image: 'photo-1504307651254-35680f356dfd',
    alt: 'Residential construction work in progress'
  },
  {
    title: 'MEP, Tiles & Interiors',
    description: 'Electrical, plumbing, precision tiling and modular interiors come together seamlessly.',
    image: 'photo-1600210492486-724fe5c67fb0',
    alt: 'Warm, finished residential interior'
  },
  {
    title: 'Handover & Protection',
    description: 'We complete waterproofing, anti-termite checks and walk you through your finished home.',
    image: 'photo-1600585154340-be6161a56a0c',
    alt: 'Completed contemporary home exterior'
  }
];

const CHECKPOINTS = [
  ['Stage 01 · Substructure', 'Soil bearing check, anti-termite soil barrier, footing reinforcement & PCC alignment.'],
  ['Stage 02 · Superstructure', 'Column plumbness, beam stirrup spacing, M20/M25 slab pour & 14-day curing discipline.'],
  ['Stage 03 · Waterproofing & MEP', 'Sunken bathroom ponding test, pressure-tested CPVC lines and concealed electrical conduits.'],
  ['Stage 04 · Finishing & Handover', 'Laser-levelled vitrified tiling, putty/primer coats, hardware alignment & final snag check.']
];

export default function ProcessPage() {
  return (
    <section id="process" className="process-page">
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Process' }]}
        eyebrow="5-Stage Execution Workflow"
        title="A Seamless Journey From"
        accent="Vision to Reality"
        subtitle="A transparent, engineering-led workflow for planning, 3D designing, costing and building your dream home with quality, precision and care."
        image={PAGE_HERO_IMAGES.process}
        imageAlt="Residential construction site and engineering supervision"
        primaryCta={{ label: 'Start Your Project', to: '/contact' }}
        secondaryCta={{ label: 'Estimate Build Cost', to: '/services/construction-cost-estimation' }}
        highlights={[
          { value: '5 Stages', label: 'Structured Project Delivery' },
          { value: '4 Checkpoints', label: 'Documented Site Audits' },
          { value: '1 Lead', label: 'Direct Engineering Supervision' }
        ]}
      />

      <div className="w process-content">
        <div className="process-timeline" aria-label="Our five project stages">
          {STEPS.map((step, index) => (
            <article key={step.title} className="process-step-card">
              <span className="process-step-number">{String(index + 1).padStart(2, '0')}</span>
              <img
                src={`https://images.unsplash.com/${step.image}?auto=format&fit=crop&w=700&q=80`}
                alt={step.alt}
                loading="lazy"
              />
              <div className="process-step-copy">
                <h3>{step.title}</h3>
                <span className="process-step-rule" aria-hidden="true"></span>
                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>

        <aside className="process-bottom-cta">
          <div className="process-bottom-copy">
            <span className="eye">Let’s build together</span>
            <h2>Turn Your Dream Home Into Reality</h2>
            <p>Get expert guidance and a free consultation for your next project.</p>
            <Link className="btn b1 process-cta-button" to="/contact">Contact Us Today <span aria-hidden="true">→</span></Link>
          </div>
          <div className="process-promises" aria-label="What you can expect">
            <div><span aria-hidden="true">✓</span><b>Quality<br />checks</b></div>
            <div><span aria-hidden="true">◷</span><b>Clear<br />milestones</b></div>
            <div><span aria-hidden="true">◇</span><b>Expert<br />coordination</b></div>
            <div><span aria-hidden="true">⌂</span><b>Project<br />support</b></div>
          </div>
        </aside>
      </div>

      {/* Site Supervision Checkpoints */}
      <section className="sec dk">
        <div className="w">
          <div className="sec-head">
            <div>
              <span className="eye">Engineering Discipline</span>
              <h2>Mandatory <em>Quality Checkpoints</em></h2>
            </div>
            <p>Every critical milestone is verified on site before the next stage is covered or finished.</p>
          </div>
          <div className="grid">
            {CHECKPOINTS.map(([title, desc]) => (
              <article key={title} className="card">
                <span className="n">✓</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <TrackBuildSection />
    </section>
  );
}
