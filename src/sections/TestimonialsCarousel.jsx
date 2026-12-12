import { useState } from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIAL_PLACEHOLDERS } from '../data/enhancementsData.js';
import '../css/sections/enhancements.css';

/**
 * TestimonialsCarousel
 * 3D-perspective rotating glass card carousel using clearly labelled placeholder reviews.
 */
export default function TestimonialsCarousel() {
  const [idx, setIdx] = useState(0);
  const count = TESTIMONIAL_PLACEHOLDERS.length;
  const prev = () => setIdx((i) => (i - 1 + count) % count);
  const next = () => setIdx((i) => (i + 1) % count);

  return (
    <section className="sec dk enh-sec" aria-label="Client testimonials carousel">
      <div className="w">
        <div className="sec-head">
          <div>
            <span className="eye">Client Stories (Editable Placeholders)</span>
            <h2>Rotating <em>Glass</em> Reviews</h2>
          </div>
          <div className="tc-nav">
            <button type="button" className="qc-btn" onClick={prev} aria-label="Previous testimonial">←</button>
            <button type="button" className="qc-btn" onClick={next} aria-label="Next testimonial">→</button>
          </div>
        </div>

        <div className="tc-stage">
          {TESTIMONIAL_PLACEHOLDERS.map((item, i) => {
            const offset = ((i - idx + count) % count);
            const rel = offset === 2 ? -1 : offset;
            return (
              <motion.blockquote
                key={item.id}
                className={`tc-card glass-panel ${rel === 0 ? 'is-center' : ''}`}
                animate={{
                  x: rel * 240,
                  scale: rel === 0 ? 1 : 0.86,
                  rotateY: rel * -16,
                  opacity: rel === 0 ? 1 : 0.45,
                  zIndex: rel === 0 ? 3 : 1
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                onClick={() => setIdx(i)}
              >
                <div className="tc-stars" aria-hidden="true">★★★★★</div>
                <p>{item.quote}</p>
                <footer>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </footer>
              </motion.blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
}
