import { useState } from 'react';
import { BEFORE_AFTER_ITEMS } from '../data/enhancementsData.js';
import '../css/sections/enhancements.css';

/**
 * BeforeAfterSlider
 * Accessible drag slider comparing raw structural stage vs. finished interior.
 */
export default function BeforeAfterSlider({ item = BEFORE_AFTER_ITEMS[0] }) {
  const [pos, setPos] = useState(50);

  return (
    <section className="sec lt enh-sec" aria-label="Before and after comparison">
      <div className="w">
        <div className="sec-head">
          <div>
            <span className="eye">Visual Transformation</span>
            <h2>Before &amp; After <em>Comparison</em></h2>
          </div>
          <p>{item.subtitle}</p>
        </div>

        <div className="ba-container">
          <img src={item.afterImg} alt={item.afterLabel} className="ba-img ba-after" loading="lazy" />
          <div className="ba-before-clip" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <img src={item.beforeImg} alt={item.beforeLabel} className="ba-img" loading="lazy" />
          </div>

          <span className="ba-badge ba-badge--before">{item.beforeLabel}</span>
          <span className="ba-badge ba-badge--after">{item.afterLabel}</span>

          <div className="ba-divider" style={{ left: `${pos}%` }} aria-hidden="true">
            <span className="ba-handle">⇄</span>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Drag to compare before and after images"
            className="ba-range"
          />
        </div>
      </div>
    </section>
  );
}
