export default function BrandLogo({ size = 'default', className = '' }) {
  const isFooter = size === 'footer';
  return (
    <span className={`brand-logo ${isFooter ? 'brand-logo--footer' : ''} ${className}`.trim()}>
      <span className="brand-emblem" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cdGoldMain" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F3D58B" />
              <stop offset="50%" stopColor="#E0A93B" />
              <stop offset="100%" stopColor="#8A6420" />
            </linearGradient>
            <linearGradient id="cdGoldSoft" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(243,213,139, 0.35)" />
              <stop offset="100%" stopColor="rgba(224,169,59, 0.08)" />
            </linearGradient>
          </defs>
          {/* Outer architectural compass ring & Vastu octagon ticks */}
          <circle cx="32" cy="32" r="29.5" stroke="url(#cdGoldMain)" strokeWidth="1.4" strokeOpacity="0.85" />
          <circle cx="32" cy="32" r="25" stroke="url(#cdGoldMain)" strokeWidth="0.75" strokeDasharray="3 3" strokeOpacity="0.55" />
          {/* Cardinal Vastu compass ticks */}
          <path d="M32 1.5V6M32 58V62.5M1.5 32H6M58 32H62.5" stroke="#F3D58B" strokeWidth="1.3" strokeLinecap="round" />
          {/* Architectural prism & pitched roof elevation */}
          <polygon points="32,12 50,26 50,48 14,48 14,26" fill="url(#cdGoldSoft)" stroke="url(#cdGoldMain)" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Inner 3D drafting roof & pillar geometry */}
          <path d="M14 26L32 12L50 26" stroke="#F3D58B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 12V48" stroke="url(#cdGoldMain)" strokeWidth="1.2" strokeOpacity="0.7" />
          <path d="M22 48V30L32 22L42 30V48" stroke="#F3D58B" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Monogram CD accent */}
          <path d="M27.5 35.5C25.5 35.5 24 37 24 39C24 41 25.5 42.5 27.5 42.5" stroke="#F3D58B" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M35 35.5H37.2C39 35.5 40.2 37 40.2 39C40.2 41 39 42.5 37.2 42.5H35V35.5Z" stroke="#F3D58B" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Base foundation line */}
          <path d="M10 48H54" stroke="url(#cdGoldMain)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand-wordmark">
        <strong>CREATIVE DESIGN</strong>
        <small>&amp; HOME SOLUTION</small>
      </span>
    </span>
  );
}
