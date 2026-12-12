import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/* Module-level in-memory flag (no localStorage / sessionStorage) */
let hasShownPreloader = false;

/**
 * Preloader
 * Animated architectural logo preloader that draws its gold SVG linework on first load.
 * Uses an in-memory module flag so it plays once per page load without web storage.
 */
export default function Preloader() {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || hasShownPreloader) return false;
    return true;
  });

  useEffect(() => {
    if (!show) return;
    hasShownPreloader = true;
    const timer = setTimeout(() => setShow(false), 1450);
    return () => clearTimeout(timer);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="site-preloader"
          role="status"
          aria-label="Loading Creative Design and Home Solution"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="preloader-inner">
            <svg viewBox="0 0 80 80" fill="none" className="preloader-svg" aria-hidden="true">
              <defs>
                <linearGradient id="preGold" x1="10" y1="10" x2="70" y2="70" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#8A6420" />
                  <stop offset="50%" stopColor="#F3D58B" />
                  <stop offset="100%" stopColor="#E0A93B" />
                </linearGradient>
              </defs>
              <motion.circle
                cx="40" cy="40" r="36" stroke="url(#preGold)" strokeWidth="1.6"
                initial={{ pathLength: 0, opacity: 0.2 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, ease: 'easeInOut' }}
              />
              <motion.path
                d="M18 33L40 16L62 33V60H18V33Z" stroke="url(#preGold)" strokeWidth="2" strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.85, delay: 0.18, ease: 'easeInOut' }}
              />
              <motion.path
                d="M28 60V38L40 28L52 38V60" stroke="#F3D58B" strokeWidth="1.6" strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.42, ease: 'easeInOut' }}
              />
              <motion.path
                d="M40 16V60" stroke="#E0A93B" strokeWidth="1" strokeOpacity="0.65"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, delay: 0.52 }}
              />
            </svg>
            <motion.div
              className="preloader-wordmark"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <strong>CREATIVE DESIGN</strong>
              <span>&amp; HOME SOLUTION</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
