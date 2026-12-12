import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform
} from 'framer-motion';
import MagneticButton from '../components/MagneticButton.jsx';
import '../css/sections/hero.css';

/* Carousel slides matching the user's Luxury / Vastu / Modular tabs */
const HERO_SLIDES = [
  {
    id: 'luxury',
    tab: 'Luxury',
    index: '01',
    eyebrow: 'Signature Residence',
    title: 'Luxury Duplex Villa',
    location: 'Cuttack · 40 × 60 ft',
    facing: 'East Facing',
    vastu: 'Vastu Score 98%',
    boq: 'BOQ Itemised',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=86',
    alt: 'Luxury duplex villa with warm architectural dusk lighting'
  },
  {
    id: 'vastu',
    tab: 'Vastu',
    index: '02',
    eyebrow: 'Vastu-Aligned Architecture',
    title: 'Courtyard Vastu Home',
    location: 'Bhubaneswar · 30 × 50 ft',
    facing: 'North-East Entry',
    vastu: 'Vastu Score 99%',
    boq: 'BOQ Itemised',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=86',
    alt: 'Modern Vastu-compliant residence with symmetrical courtyard design'
  },
  {
    id: 'modular',
    tab: 'Modular',
    index: '03',
    eyebrow: 'Bespoke Interiors',
    title: 'Modular Kitchen Suite',
    location: 'Cuttack · Agni Corner',
    facing: 'South-East Zone',
    vastu: 'Vastu Score 96%',
    boq: 'BOQ Itemised',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=86',
    alt: 'Contemporary L-shaped modular kitchen with quartz counter'
  }
];

/* Animated count-up stats displayed directly below the Hero CTAs */
const HERO_STATS = [
  { target: 85, suffix: '+', label: 'Projects Delivered' },
  { target: 12, suffix: '+', label: 'Years Experience' },
  { target: 2.4, suffix: 'L+', decimals: 1, label: 'Sq Ft Built' },
  { target: 90, suffix: '+', label: 'Happy Families' }
];

/* Ambient floating gold dust particles (deterministic positions to avoid layout shift) */
const DUST_PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 7) % 94}%`,
  top: `${(i * 29 + 11) % 88}%`,
  size: (i % 3) + 2,
  delay: (i % 6) * 0.8,
  duration: 6 + (i % 5) * 1.6
}));

const AUTOPLAY_MS = 5600;

/** Count-up number animation component */
function CountUp({ target, suffix = '', decimals = 0 }) {
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (prefersReduced) {
      setValue(target);
      return;
    }
    let frame;
    const duration = 1600;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, prefersReduced]);

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

/** Word-by-word masked reveal helper */
function MaskedWord({ children, delay = 0, className = '' }) {
  const prefersReduced = useReducedMotion();
  return (
    <span className="hero-word-mask">
      <motion.span
        className={`hero-word ${className}`.trim()}
        initial={prefersReduced ? false : { y: '110%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: 0.72,
          delay,
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * HeroSection
 * Full-bleed architectural hero featuring:
 * - Animated SVG blueprint grid drawing in
 * - Cursor-following soft gold radial glow
 * - Floating ambient gold dust particles
 * - Word-by-word masked headline reveal with gold shimmer on "Timeless"
 * - 3D tilt parallax card carousel with Ken Burns motion, auto-play progress bar,
 *   floating glass chips, and Luxury / Vastu / Modular thumbnail tabs
 * - Animated count-up stats & scroll-down cue
 */
export default function HeroSection() {
  const heroRef = useRef(null);
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Cursor-following radial glow coordinates (percentage)
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(40);
  const smoothGlowX = useSpring(glowX, { stiffness: 120, damping: 24 });
  const smoothGlowY = useSpring(glowY, { stiffness: 120, damping: 24 });
  const glowBg = useTransform(
    [smoothGlowX, smoothGlowY],
    ([x, y]) =>
      `radial-gradient(640px circle at ${x}% ${y}%, rgba(224,169,59, 0.16), transparent 60%)`
  );

  // 3D tilt motion values for the right showcase card
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 22
  });
  const rotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [7, -7]), {
    stiffness: 200,
    damping: 22
  });

  // Auto-play timer for carousel
  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, prefersReduced, activeIndex]);

  const handleHeroMouseMove = (e) => {
    if (!heroRef.current || prefersReduced) return;
    const rect = heroRef.current.getBoundingClientRect();
    glowX.set(((e.clientX - rect.left) / rect.width) * 100);
    glowY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleCardMouseMove = (e) => {
    if (!cardRef.current || prefersReduced) return;
    const rect = cardRef.current.getBoundingClientRect();
    tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    setPaused(false);
  };

  const slide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="home"
      ref={heroRef}
      className="cd-hero"
      onMouseMove={handleHeroMouseMove}
    >
      {/* 0. Bright Full-Bleed 3-Image Background Slideshow (1.2s crossfade + Ken Burns) */}
      <div className="cd-hero-bg-slideshow" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img
            key={`bg-${slide.id}`}
            src={slide.image}
            alt=""
            fetchpriority="high"
            decoding="async"
            className="cd-hero-bg-img"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.2, ease: 'easeInOut' }, scale: { duration: 8, ease: 'easeOut' } }}
          />
        </AnimatePresence>
        <div className="cd-hero-directional-scrim" />
        {!prefersReduced && <div className="hb-light-sweep" />}
      </div>

      {/* 1. Animated Blueprint Grid SVG Background (subtle 6% overlay) */}
      <div className="cd-hero-blueprint" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bpLine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(224,169,59,0.02)" />
              <stop offset="50%" stopColor="rgba(224,169,59,0.16)" />
              <stop offset="100%" stopColor="rgba(224,169,59,0.02)" />
            </linearGradient>
          </defs>
          {/* Vertical drafting lines */}
          {[180, 360, 540, 720, 900, 1080, 1260].map((x, idx) => (
            <motion.line
              key={`v-${x}`}
              x1={x}
              y1="0"
              x2={x}
              y2="900"
              stroke="url(#bpLine)"
              strokeWidth="1"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.4, delay: idx * 0.08, ease: 'easeOut' }}
            />
          ))}
          {/* Horizontal drafting lines */}
          {[150, 300, 450, 600, 750].map((y, idx) => (
            <motion.line
              key={`h-${y}`}
              x1="0"
              y1={y}
              x2="1440"
              y2={y}
              stroke="url(#bpLine)"
              strokeWidth="1"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.3, delay: 0.2 + idx * 0.09, ease: 'easeOut' }}
            />
          ))}
          {/* Subtle architectural compass arc */}
          <motion.circle
            cx="1040"
            cy="420"
            r="280"
            fill="none"
            stroke="rgba(224,169,59,0.12)"
            strokeWidth="1"
            strokeDasharray="6 8"
            initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, delay: 0.35 }}
          />
        </svg>
      </div>

      {/* 2. Cursor-Following Soft Gold Glow */}
      <motion.div className="cd-hero-glow" style={{ background: glowBg }} aria-hidden="true" />

      {/* 3. Floating Ambient Gold Dust Particles */}
      {!prefersReduced && (
        <div className="cd-hero-particles" aria-hidden="true">
          {DUST_PARTICLES.map((p) => (
            <span
              key={p.id}
              className="cd-dust"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`
              }}
            />
          ))}
        </div>
      )}

      {/* 4. Main Two-Column Hero Content */}
      <div className="w cd-hero-grid">
        {/* Left Column: Headline, Description, CTAs, Count-up Stats */}
        <div className="cd-hero-copy">
          <motion.span
            className="cd-hero-eyebrow"
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <i aria-hidden="true" />
            Odisha Architecture · Vastu · Turnkey Build
          </motion.span>

          {/* Word-by-word masked reveal; "Around You." grouped to prevent orphan word */}
          <h1 className="cd-hero-title">
            <MaskedWord delay={0.08}>We</MaskedWord>{' '}
            <MaskedWord delay={0.16}>Build</MaskedWord>{' '}
            <MaskedWord delay={0.24} className="cd-gold-shimmer">
              Timeless
            </MaskedWord>{' '}
            <MaskedWord delay={0.34}>Spaces.</MaskedWord>{' '}
            <MaskedWord delay={0.44}>Built</MaskedWord>{' '}
            <span className="cd-hero-nowrap">
              <MaskedWord delay={0.54}>Around</MaskedWord>{' '}
              <MaskedWord delay={0.62}>You.</MaskedWord>
            </span>
          </h1>

          <motion.p
            className="cd-hero-subtitle"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            Vastu-compliant house planning, photoreal 3D visualization, transparent BOQ cost
            estimation and turnkey construction—personally guided by{' '}
            <strong>Er. Dillip Ku. Mohanty</strong>.
          </motion.p>

          {/* Primary gold gradient, Outlined 3D, Text-link Cost Calculator */}
          <motion.div
            className="cd-hero-ctas"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.58 }}
          >
            <MagneticButton strength={0.2}>
              <Link to="/projects" className="btn btn-gold cd-hero-btn">
                Explore Our Work <span aria-hidden="true">→</span>
              </Link>
            </MagneticButton>

            <MagneticButton strength={0.16}>
              <Link to="/view3d" className="btn b2 cd-hero-btn">
                Launch 3D Viewer
              </Link>
            </MagneticButton>

            <Link
              to="/services/construction-cost-estimation"
              className="cd-hero-text-link"
            >
              Cost Calculator <span aria-hidden="true">→</span>
            </Link>
          </motion.div>

          {/* Animated Count-up Stats Strip */}
          <motion.div
            className="cd-hero-stats"
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.72 }}
            aria-label="Studio track record"
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="cd-hero-stat">
                <strong>
                  <CountUp
                    target={stat.target}
                    suffix={stat.suffix}
                    decimals={stat.decimals || 0}
                  />
                </strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Column: 3D Tilt Card Carousel + Floating Glass Chips + Thumbnail Tabs */}
        <motion.div
          className="cd-hero-stage"
          initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            ref={cardRef}
            className="cd-tilt-perspective"
            onMouseMove={handleCardMouseMove}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={handleCardMouseLeave}
          >
            <motion.div
              className="cd-tilt-card glass-card"
              style={prefersReduced ? undefined : { rotateX, rotateY }}
            >
              {/* Image viewport with Ken Burns slow zoom */}
              <div className="cd-card-viewport">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={slide.id}
                    src={slide.image}
                    alt={slide.alt}
                    className="cd-card-img"
                    initial={{ opacity: 0.25, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2, scale: 1.02 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
                <div className="cd-card-scrim" aria-hidden="true" />

                {/* Top badge */}
                <div className="cd-card-top">
                  <span className="cd-card-eyebrow">{slide.eyebrow}</span>
                  <span className="cd-card-count">{slide.index} / 03</span>
                </div>

                {/* Bottom slide caption */}
                <div className="cd-card-caption">
                  <strong>{slide.title}</strong>
                  <span>{slide.location}</span>
                </div>

                {/* Auto-play gold progress bar */}
                <div className="cd-autoplay-track" aria-hidden="true">
                  <motion.div
                    key={`${slide.id}-${paused}`}
                    className="cd-autoplay-fill"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: paused || prefersReduced ? 0 : 1 }}
                    transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                  />
                </div>
              </div>

              {/* Floating Glass Chips overlapping card edges (3D depth layers) */}
              <div className="cd-float-chip cd-float-chip--vastu" data-cursor="hover">
                <i aria-hidden="true">◇</i>
                <span>{slide.vastu}</span>
              </div>
              <div className="cd-float-chip cd-float-chip--facing" data-cursor="hover">
                <i aria-hidden="true">↗</i>
                <span>{slide.facing}</span>
              </div>
              <div className="cd-float-chip cd-float-chip--boq" data-cursor="hover">
                <i aria-hidden="true">▣</i>
                <span>{slide.boq}</span>
              </div>
            </motion.div>
          </div>

          {/* Thumbnail Tabs: Luxury / Vastu / Modular */}
          <div className="cd-thumb-tabs" role="tablist" aria-label="Hero showcase categories">
            {HERO_SLIDES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`cd-thumb-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <img src={item.image} alt="" loading="lazy" />
                  <span className="cd-thumb-text">
                    <small>{item.index}</small>
                    <strong>{item.tab}</strong>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* 5. Bottom Glass Info Bar (3 quick facts + Pause slideshow control + Scroll Cue) */}
      <div className="cd-hero-bottom-bar" aria-label="Studio highlights">
        <div className="cd-bottom-facts">
          <span><i aria-hidden="true">◇</i> Vastu-Compliant Planning</span>
          <span><i aria-hidden="true">▣</i> End-to-End Turnkey Builds</span>
          <span><i aria-hidden="true">△</i> 3D Design &amp; Estimation</span>
        </div>
        <button
          type="button"
          className="cd-pause-btn"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume background slideshow' : 'Pause background slideshow'}
        >
          {paused ? '▶ Play' : '⏸ Pause'}
        </button>
      </div>

      <motion.a
        href="#home-next"
        className="cd-scroll-cue"
        aria-label="Scroll down to explore"
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        <span className="cd-scroll-line" aria-hidden="true" />
        <small>Scroll</small>
      </motion.a>
    </section>
  );
}
