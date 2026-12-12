import { useEffect, useRef, useState } from 'react';

/**
 * CustomCursor
 * Enhances (never hides) the user's native pointer with a crisp, high-contrast
 * gold halo ring that expands smoothly on buttons, links, and interactive controls.
 * Keeping the native cursor guarantees maximum visibility on dark, gold, and white surfaces.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let isVisible = false;
    let rafId = null;

    const setVisible = (active) => {
      if (active === isVisible) return;
      isVisible = active;
      if (ringRef.current) ringRef.current.style.opacity = active ? '1' : '0';
    };

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const interactive = e.target?.closest?.(
        'a, button, [role="tab"], input, textarea, select, label, summary, [data-cursor="hover"]'
      );
      if (ringRef.current) {
        ringRef.current.classList.toggle('is-hovering', Boolean(interactive));
      }
    };

    const handleDown = () => {
      if (ringRef.current) ringRef.current.classList.add('is-pressed');
    };

    const handleUp = () => {
      if (ringRef.current) ringRef.current.classList.remove('is-pressed');
    };

    const handleLeave = () => setVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <div ref={ringRef} className="cursor-ring" />
    </div>
  );
}
