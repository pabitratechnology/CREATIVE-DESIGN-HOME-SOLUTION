import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BOQ_BREAKDOWN, CALCULATOR_RATES } from '../data/enhancementsData.js';
import '../css/sections/enhancements.css';

function formatINR(amount) {
  if (amount >= 10000000) return `₹ ${(amount / 10000000).toFixed(2)} Cr`;
  return `₹ ${(amount / 100000).toFixed(2)} Lakhs`;
}

/**
 * CostCalculatorSection
 * Interactive planning estimator with plot size slider, floor selector,
 * finish tier toggle (Standard / Premium / Luxury), and animated SVG donut chart.
 * Clearly labelled as indicative placeholder estimates.
 */
export default function CostCalculatorSection() {
  const [plotArea, setPlotArea] = useState(1200);
  const [floors, setFloors] = useState(2);
  const [finish, setFinish] = useState('premium');

  const rateInfo = CALCULATOR_RATES[finish];
  const builtUpArea = Math.round(plotArea * 0.85 * floors);
  const totalCost = builtUpArea * rateInfo.rate;

  const donutSegments = useMemo(() => {
    const r = 68;
    const c = 2 * Math.PI * r;
    let offset = 0;
    return BOQ_BREAKDOWN.map((item) => {
      const dash = (item.pct / 100) * c;
      const seg = { ...item, dash, gap: c - dash, offset };
      offset += dash;
      return seg;
    });
  }, []);

  return (
    <section className="sec dk enh-sec" aria-label="Interactive construction cost estimator">
      <div className="w">
        <div className="sec-head">
          <div>
            <span className="eye">Interactive Planning Tool</span>
            <h2>Construction <em>Cost Estimator</em></h2>
          </div>
          <p>Adjust plot size, floors and finish grade for an indicative budget range and BOQ cost split.</p>
        </div>

        <div className="calc-card glass-panel">
          <div className="calc-controls">
            {/* Plot Area Slider */}
            <div className="calc-field">
              <div className="calc-label-row">
                <label htmlFor="calc-plot-range">Plot Area (sq. ft.)</label>
                <strong>{plotArea.toLocaleString('en-IN')} sq. ft.</strong>
              </div>
              <input
                id="calc-plot-range"
                type="range"
                min="600"
                max="5000"
                step="50"
                value={plotArea}
                onChange={(e) => setPlotArea(Number(e.target.value))}
                className="calc-slider"
              />
            </div>

            {/* Floors */}
            <div className="calc-field">
              <span className="calc-label">Number of Floors</span>
              <div className="calc-pills">
                {[1, 2, 3, 4].map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`calc-pill ${floors === f ? 'is-active' : ''}`}
                    onClick={() => setFloors(f)}
                  >
                    {f === 1 ? 'Ground' : `G + ${f - 1}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Finish Tier */}
            <div className="calc-field">
              <span className="calc-label">Finish Grade</span>
              <div className="calc-pills">
                {Object.entries(CALCULATOR_RATES).map(([key, info]) => (
                  <button
                    key={key}
                    type="button"
                    className={`calc-pill ${finish === key ? 'is-active' : ''}`}
                    onClick={() => setFinish(key)}
                  >
                    {info.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="calc-disclaimer">
              * Indicative estimate only ({rateInfo.note}). Actual cost depends on soil, structural design, material brands and site conditions.
            </p>
            <div className="calc-actions">
              <Link to="/services/construction-cost-estimation" className="btn btn-gold">
                Open Full PDF Calculator →
              </Link>
              <a
                href={`https://wa.me/917978032577?text=${encodeURIComponent(
                  `Hi, I'd like a detailed BOQ estimate for a ${plotArea} sq.ft. plot, ${floors === 1 ? 'Ground' : `G+${floors - 1}`} floor(s), ${rateInfo.label} finish.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn b2"
              >
                Send on WhatsApp
              </a>
            </div>
          </div>

          <div className="calc-output">
            <div className="calc-donut-wrap">
              <svg viewBox="0 0 180 180" className="calc-donut" role="img" aria-label="BOQ cost breakdown donut chart">
                <circle cx="90" cy="90" r="68" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="18" />
                {donutSegments.map((seg) => (
                  <circle
                    key={seg.key}
                    cx="90"
                    cy="90"
                    r="68"
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="18"
                    strokeDasharray={`${seg.dash} ${seg.gap}`}
                    strokeDashoffset={-seg.offset}
                    transform="rotate(-90 90 90)"
                    style={{ transition: 'stroke-dasharray 0.4s ease, stroke-dashoffset 0.4s ease' }}
                  />
                ))}
              </svg>
              <div className="calc-donut-center">
                <small>Estimated Total</small>
                <strong>{formatINR(totalCost)}</strong>
                <span>~{builtUpArea.toLocaleString('en-IN')} sq. ft. built-up</span>
              </div>
            </div>

            <ul className="calc-legend">
              {BOQ_BREAKDOWN.map((item) => (
                <li key={item.key}>
                  <span className="calc-swatch" style={{ background: item.color }} aria-hidden="true" />
                  <span className="calc-legend-label">{item.label}</span>
                  <strong>{item.pct}%</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
