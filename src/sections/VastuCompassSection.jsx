import { useState } from 'react';
import { VASTU_DIRECTIONS } from '../data/enhancementsData.js';
import '../css/sections/enhancements.css';

/**
 * VastuCompassSection
 * Interactive 8-direction Vastu compass. Hover or click any direction
 * to view ideal room placements, things to avoid, and architectural tips.
 */
export default function VastuCompassSection() {
  const [activeKey, setActiveKey] = useState('E');
  const active = VASTU_DIRECTIONS.find((d) => d.key === activeKey) || VASTU_DIRECTIONS[2];

  // Radial positions around the compass ring (degrees, 0 = North/top)
  const positions = [
    { key: 'N', x: 50, y: 12 },
    { key: 'NE', x: 77, y: 23 },
    { key: 'E', x: 88, y: 50 },
    { key: 'SE', x: 77, y: 77 },
    { key: 'S', x: 50, y: 88 },
    { key: 'SW', x: 23, y: 77 },
    { key: 'W', x: 12, y: 50 },
    { key: 'NW', x: 23, y: 23 }
  ];

  return (
    <section className="sec nv enh-sec" aria-label="Interactive Vastu compass guide">
      <div className="w">
        <div className="sec-head">
          <div>
            <span className="eye">Interactive Vastu Guide</span>
            <h2>Explore the <em>8-Direction</em> Vastu Compass</h2>
          </div>
          <p>Hover or click any direction to inspect recommended room placement and daylight planning notes.</p>
        </div>

        <div className="vastu-layout">
          <div className="vastu-compass-wrap" role="tablist" aria-label="Vastu directions">
            <div className="vastu-ring" aria-hidden="true" />
            <div className="vastu-ring-inner" aria-hidden="true" />
            <div className="vastu-center" aria-hidden="true">
              <span>{active.key}</span>
              <small>Vastu</small>
            </div>

            {positions.map((pos) => {
              const item = VASTU_DIRECTIONS.find((d) => d.key === pos.key);
              const isSelected = pos.key === activeKey;
              return (
                <button
                  key={pos.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`vastu-node ${isSelected ? 'is-active' : ''}`}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  onMouseEnter={() => setActiveKey(pos.key)}
                  onFocus={() => setActiveKey(pos.key)}
                  onClick={() => setActiveKey(pos.key)}
                  title={`${item.label} — ${item.short}`}
                >
                  {pos.key}
                </button>
              );
            })}
          </div>

          <div className="vastu-panel glass-panel">
            <span className="eye">{active.key} · {active.short}</span>
            <h3>{active.label} Direction Guidance</h3>
            <dl className="vastu-dl">
              <div>
                <dt>Ideal Placement</dt>
                <dd>{active.ideal}</dd>
              </div>
              <div>
                <dt>Avoid</dt>
                <dd>{active.avoid}</dd>
              </div>
              <div>
                <dt>Design Tip</dt>
                <dd>{active.tip}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
