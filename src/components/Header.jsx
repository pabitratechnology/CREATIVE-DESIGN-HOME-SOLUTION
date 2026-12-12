import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import BrandLogo from './BrandLogo.jsx';
import MagneticButton from './MagneticButton.jsx';
import { SERVICES } from '../data/siteContent.js';

const NAV = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/projects', 'Projects'],
  ['/view3d', '3D View'],
  ['/process', 'Process'],
  ['/insights', 'Insights'],
  ['/contact', 'Contact']
];

/**
 * Header
 * Single unified sticky glass navbar merging brand, sliding-pill navigation,
 * direct phone quick-link, CTA button, and gold scroll progress bar.
 * Features a full-screen staggered slide-in menu on mobile.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Continuous gold scroll progress bar at the very top edge
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001
  });

  // Close menus whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  // Shrink & intensify glass blur once the user scrolls past 36px
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Allow closing mobile menu with Escape key and lock background scroll while open
  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const isActiveRoute = (to) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to || location.pathname.startsWith(to + '/');
  };

  return (
    <header className={`glass-header ${scrolled ? 'is-scrolled' : ''}`}>
      {/* Gold Scroll Progress Bar pinned to top edge */}
      <motion.div
        className="header-progress-bar"
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
      />

      <div className="glass-header-inner">
        {/* Left: Existing bespoke architectural logo */}
        <Link
          to="/"
          className="header-brand"
          aria-label="Creative Design and Home Solution home"
        >
          <BrandLogo />
        </Link>

        {/* Center: Desktop pill navigation with Framer Motion layoutId + Services dropdown */}
        <nav className="glass-nav" aria-label="Primary navigation">
          {NAV.map(([to, label]) => {
            const active = isActiveRoute(to);
            if (to === '/services') {
              return (
                <div
                  key={to}
                  className="nav-dropdown-wrap"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <NavLink
                    to={to}
                    className={`glass-nav-link nav-dropdown-trigger ${active ? 'is-active' : ''}`}
                    aria-haspopup="menu"
                    aria-expanded={servicesOpen}
                    onFocus={() => setServicesOpen(true)}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeNavPill"
                        className="glass-nav-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="glass-nav-label">
                      {label} <span className={`nav-caret ${servicesOpen ? 'is-open' : ''}`} aria-hidden="true">▾</span>
                    </span>
                  </NavLink>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        className="nav-mega-dropdown"
                        role="menu"
                        aria-label="Services submenu"
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="nav-mega-grid">
                          {SERVICES.map((srv) => (
                            <Link
                              key={srv.slug}
                              to={`/services/${srv.slug}`}
                              role="menuitem"
                              className={`nav-mega-item ${location.pathname === `/services/${srv.slug}` ? 'is-current' : ''}`}
                              onClick={() => setServicesOpen(false)}
                            >
                              <span className="nav-mega-icon" aria-hidden="true">{srv.icon}</span>
                              <span className="nav-mega-copy">
                                <strong>{srv.title}</strong>
                                <small>{srv.eyebrow}</small>
                              </span>
                            </Link>
                          ))}
                        </div>
                        <div className="nav-mega-footer">
                          <Link to="/services" onClick={() => setServicesOpen(false)}>
                            View All Services &amp; Packages →
                          </Link>
                          <Link to="/services/construction-cost-estimation" onClick={() => setServicesOpen(false)}>
                            Cost Calculator →
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }
            return (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={`glass-nav-link ${active ? 'is-active' : ''}`}
              >
                {active && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="glass-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="glass-nav-label">{label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right: Merged compact contact phone + magnetic Estimate CTA + mobile trigger */}
        <div className="header-actions">
          <a
            href="tel:+917978032577"
            className="header-phone"
            aria-label="Call Er. Dillip Mohanty at +91 79780 32577"
          >
            <span className="header-phone-dot" aria-hidden="true" />
            <span>+91 79780 32577</span>
          </a>

          <MagneticButton strength={0.18}>
            <Link to="/services/construction-cost-estimation" className="btn btn-gold header-cta">
              Get Estimate <span aria-hidden="true">→</span>
            </Link>
          </MagneticButton>

          <button
            type="button"
            className={`mobile-menu-trigger ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Full-screen slide-in mobile drawer rendered via Portal so backdrop-filter on <header> never clips it */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                id="mobile-nav-drawer"
                className="mobile-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation"
                initial={{ opacity: 0, x: '100%' }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: '100%' }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mobile-drawer-top">
                  <Link
                    to="/"
                    className="mobile-drawer-brand"
                    onClick={() => setMenuOpen(false)}
                  >
                    <BrandLogo />
                  </Link>
                  <button
                    type="button"
                    className="mobile-drawer-close"
                    aria-label="Close navigation menu"
                    onClick={() => setMenuOpen(false)}
                  >
                    ×
                  </button>
                </div>

                <div className="mobile-drawer-links">
                  {NAV.map(([to, label], index) => {
                    const active = isActiveRoute(to);
                    if (to === '/services') {
                      return (
                        <motion.div
                          key={to}
                          initial={{ opacity: 0, x: 24 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 0.06 + index * 0.04,
                            duration: 0.32,
                            ease: [0.22, 1, 0.36, 1]
                          }}
                        >
                          <div className="mobile-services-row">
                            <Link
                              to={to}
                              className={`mobile-drawer-link ${active ? 'is-active' : ''}`}
                              onClick={() => setMenuOpen(false)}
                            >
                              <small>{String(index + 1).padStart(2, '0')}</small>
                              <span>{label}</span>
                            </Link>
                            <button
                              type="button"
                              className={`mobile-services-toggle ${mobileServicesOpen ? 'is-open' : ''}`}
                              aria-label="Toggle services submenu"
                              aria-expanded={mobileServicesOpen}
                              onClick={() => setMobileServicesOpen((o) => !o)}
                            >
                              ▾
                            </button>
                          </div>
                          {mobileServicesOpen && (
                            <div className="mobile-sublinks">
                              {SERVICES.map((srv) => (
                                <Link
                                  key={srv.slug}
                                  to={`/services/${srv.slug}`}
                                  className="mobile-sublink"
                                  onClick={() => setMenuOpen(false)}
                                >
                                  <span>{srv.icon}</span>
                                  <span>{srv.title}</span>
                                </Link>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      );
                    }
                    return (
                      <motion.div
                        key={to}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.06 + index * 0.04,
                          duration: 0.32,
                          ease: [0.22, 1, 0.36, 1]
                        }}
                      >
                        <Link
                          to={to}
                          className={`mobile-drawer-link ${active ? 'is-active' : ''}`}
                          onClick={() => setMenuOpen(false)}
                        >
                          <small>{String(index + 1).padStart(2, '0')}</small>
                          <span>{label}</span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                <motion.div
                  className="mobile-drawer-footer"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.36, duration: 0.3 }}
                >
                  <a href="tel:+917978032577" className="mobile-contact-item">
                    ✆ +91 79780 32577
                  </a>
                  <a href="mailto:dillipmohanty17@gmail.com" className="mobile-contact-item">
                    ✉ dillipmohanty17@gmail.com
                  </a>
                  <div className="mobile-drawer-ctas">
                    <Link
                      to="/services/construction-cost-estimation"
                      className="btn btn-gold"
                      onClick={() => setMenuOpen(false)}
                    >
                      Cost Calculator →
                    </Link>
                    <a
                      href="https://wa.me/917978032577"
                      className="btn b2"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp Chat
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  );
}
