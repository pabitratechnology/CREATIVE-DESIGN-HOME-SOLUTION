import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion';
import '../css/components/heroBanner.css';

/** Count-up helper for numeric stat values (e.g. "100%", "05", "6+") */
function StatValue({ value }) {
  const prefersReduced = useReducedMotion();
  const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);
  const numeric = match ? parseFloat(match[1]) : null;
  const suffix = match ? match[2] : '';
  const padZero = match && match[1].startsWith('0') && match[1].length === 2;

  const [display, setDisplay] = useState(
    numeric === null || prefersReduced ? value : `${padZero ? '00' : '0'}${suffix}`
  );

  useEffect(() => {
    if (numeric === null || prefersReduced) {
      setDisplay(value);
      return;
    }
    let raf;
    const duration = 1200;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const curr = Math.round(numeric * eased);
      setDisplay(`${padZero ? String(curr).padStart(2, '0') : curr}${suffix}`);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, numeric, suffix, padZero, prefersReduced]);

  return <>{display}</>;
}

/** Word-by-word masked reveal helper (staggered 60ms) */
function MaskedWords({ text, startDelay = 0, className = '' }) {
  const prefersReduced = useReducedMotion();
  const words = String(text || '').trim().split(/\s+/);
  return words.map((word, idx) => (
    <span key={`${word}-${idx}`} className="hb-word-mask">
      <motion.span
        className={`hb-word ${className}`.trim()}
        initial={prefersReduced ? false : { y: '110%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: 0.65,
          delay: startDelay + idx * 0.06,
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        {word}
      </motion.span>
      {idx < words.length - 1 ? '\u00A0' : ''}
    </span>
  ));
}

/**
 * HeroBanner
 * Flagship inner-page hero with:
 * - 88svh desktop / 75svh mobile, padding-top clearing sticky navbar
 * - 55/45 two-column grid (left copy + clear right photographic zone)
 * - Bright full-bleed photo with custom objectPosition & exact directional gradient
 * - Faint left-masked blueprint grid + top-right soft gold radial glow
 * - Floating founder glass card (About) + rotating circular Vastu badge
 * - Unified frosted glass stat bar overlapping the hero bottom edge by -40px
 */
export default function HeroBanner({
  image,
  mobileImage,
  alt = '',
  objectPosition = 'right center',
  eyebrow,
  title,
  accent,
  subtitle,
  breadcrumbs = [],
  height = 'medium',
  highlights = [],
  showFounderCard = false,
  nextBg = 'ivory',
  children
}) {
  const bannerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [loaded, setLoaded] = useState(false);

  // Subtle mouse parallax (photo moves gently, floating card moves more)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const photoX = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 110, damping: 24 });
  const photoY = useSpring(useTransform(my, [-0.5, 0.5], [-6, 6]), { stiffness: 110, damping: 24 });
  const cardX = useSpring(useTransform(mx, [-0.5, 0.5], [-20, 20]), { stiffness: 130, damping: 22 });
  const cardY = useSpring(useTransform(my, [-0.5, 0.5], [-16, 16]), { stiffness: 130, damping: 22 });

  // Gentle scroll parallax
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start start', 'end start']
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  const handleMouseMove = (e) => {
    if (!bannerRef.current || prefersReduced) return;
    const rect = bannerRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const titleWordsCount = title ? String(title).trim().split(/\s+/).length : 0;

  return (
    <div className={`hb-wrapper hb-next-${nextBg}`}>
      <section
        ref={bannerRef}
        className={`hb-root hb-inner-hero hb-${height}`}
        onMouseMove={handleMouseMove}
      >
        {/* Full-bleed background photograph with brightness polish & parallax */}
        <motion.div
          className="hb-media-layer"
          style={prefersReduced ? undefined : { x: photoX, y: scrollY }}
          aria-hidden="true"
        >
          <div className={`hb-blur-placeholder ${loaded ? 'is-hidden' : ''}`} />
          <picture className="hb-picture">
            {mobileImage && (
              <source media="(max-width: 768px)" srcSet={mobileImage} type="image/webp" />
            )}
            <img
              src={image}
              alt={alt}
              fetchpriority="high"
              decoding="async"
              style={{ objectPosition }}
              className={`hb-img hb-img-bright ${loaded ? 'is-loaded' : ''} ${prefersReduced ? '' : 'hb-ken-burns-10'}`}
              onLoad={() => setLoaded(true)}
              onError={() => setLoaded(true)}
            />
          </picture>
        </motion.div>

        {/* Exact directional overlay leaving right side crisp & bright */}
        <div className="hb-directional-overlay-v2" aria-hidden="true" />

        {/* Left-masked 5% blueprint grid */}
        <div className="hb-blueprint-left" aria-hidden="true" />

        {/* Soft gold radial glow top-right */}
        <div className="hb-gold-glow" aria-hidden="true" />

        {/* One-time diagonal light sweep */}
        {!prefersReduced && <div className="hb-light-sweep" aria-hidden="true" />}

        {/* 55 / 45 Two-Column Grid */}
        <div className="w hb-grid-5545">
          <div className="hb-left-col">
            {breadcrumbs.length > 0 && (
              <nav className="hb-breadcrumb-v2" aria-label="Breadcrumb">
                <ol>
                  {breadcrumbs.map((crumb, index) => {
                    const isLast = index === breadcrumbs.length - 1;
                    return (
                      <li key={crumb.label}>
                        {index > 0 && <span className="hb-crumb-sep" aria-hidden="true">/</span>}
                        {crumb.to && !isLast ? (
                          <Link to={crumb.to}>{crumb.label}</Link>
                        ) : (
                          <span aria-current="page">{crumb.label}</span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </nav>
            )}

            {eyebrow && (
              <motion.span
                className="hb-eyebrow"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {eyebrow}
              </motion.span>
            )}

            {title && (
              <h1 className="hb-title-v2">
                <MaskedWords text={title} startDelay={0.05} />
                {accent && (
                  <>
                    {' '}
                    <MaskedWords
                      text={accent}
                      startDelay={0.05 + titleWordsCount * 0.06}
                      className="hb-accent-shimmer-v2"
                    />
                  </>
                )}
              </h1>
            )}

            {subtitle && (
              <motion.p
                className="hb-subtitle-v2"
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
              >
                {subtitle}
              </motion.p>
            )}

            {children && (
              <motion.div
                className="hb-actions-v2"
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.36 }}
              >
                {children}
              </motion.div>
            )}
          </div>

          {/* Right 45% clear photographic showcase column with floating card + spinning badge */}
          <div className="hb-right-col" aria-hidden="true">
            {/* Rotating Circular Vastu Seal Badge */}
            <div className={`hb-rotating-badge ${prefersReduced ? '' : 'is-spinning'}`}>
              <svg viewBox="0 0 120 120" className="hb-rotating-svg">
                <defs>
                  <path
                    id="vastuCirclePath"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text fill="#F3D58B" fontSize="9.6" fontWeight="700" letterSpacing="2.4">
                  <textPath href="#vastuCirclePath" startOffset="0%">
                    VASTU VERIFIED • ODISHA • VASTU VERIFIED •
                  </textPath>
                </text>
              </svg>
              <span className="hb-rotating-center">◇</span>
            </div>

            {showFounderCard && (
              <motion.div
                className={`hb-founder-card ${prefersReduced ? '' : 'hb-gentle-float'}`}
                style={prefersReduced ? undefined : { x: cardX, y: cardY }}
              >
                <div className="hb-founder-avatar">DM</div>
                <div className="hb-founder-meta">
                  <strong>Er. Dillip Ku. Mohanty</strong>
                  <span>Founder &amp; Chief Engineer</span>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Full-Width Edge-to-Edge Architectural Stat Bar */}
      {highlights.length > 0 && (
        <motion.div
          className="hb-stat-bar-full"
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32 }}
        >
          <div className="hb-stat-bar-top-line" aria-hidden="true" />
          <div className="w hb-stat-bar-inner">
            {highlights.map((item) => (
              <div key={item.label} className="hb-stat-bar-item">
                <strong><StatValue value={item.value} /></strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
