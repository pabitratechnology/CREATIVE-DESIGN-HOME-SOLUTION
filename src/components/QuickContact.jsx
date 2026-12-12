import { useEffect, useState } from 'react';

/**
 * QuickContact
 * Floating WhatsApp, Call, and Back-to-Top buttons.
 * Appears smoothly after scrolling 300px to keep the Hero clean.
 */
export default function QuickContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className={`qc-enhanced ${visible ? 'is-visible' : ''}`} aria-label="Quick contact actions">
      <button
        type="button"
        className="qc-btn"
        onClick={scrollToTop}
        title="Back to top"
        aria-label="Back to top"
      >
        ↑
      </button>
      <a
        href="https://wa.me/917978032577"
        className="qc-btn qc-btn--wa"
        title="WhatsApp 7978032577"
        aria-label="WhatsApp"
        target="_blank"
        rel="noopener noreferrer"
      >
        ✆
      </a>
      <a
        href="tel:+919861580152"
        className="qc-btn"
        title="Call 9861580152"
        aria-label="Call us"
      >
        ☏
      </a>
    </div>
  );
}
