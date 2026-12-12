import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * RouteCurtain
 * Renders a subtle, fast luxury gold curtain wipe on client-side route transitions.
 * Skips initial mount and respects prefers-reduced-motion.
 */
export default function RouteCurtain() {
  const { pathname } = useLocation();
  const isFirst = useRef(true);
  const [wiping, setWiping] = useState(false);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setWiping(true);
    const t = setTimeout(() => setWiping(false), 520);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <AnimatePresence>
      {wiping && (
        <motion.div
          key={pathname}
          className="route-curtain"
          aria-hidden="true"
          initial={{ scaleX: 0, transformOrigin: '0% 50%' }}
          animate={{ scaleX: [0, 1, 1, 0], transformOrigin: ['0% 50%', '0% 50%', '100% 50%', '100% 50%'] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, times: [0, 0.42, 0.58, 1], ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </AnimatePresence>
  );
}
