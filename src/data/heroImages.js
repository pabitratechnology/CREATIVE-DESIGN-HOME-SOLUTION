/**
 * Master Hero Photography Map
 *
 * Replace any local file inside `/public/images/hero/` to automatically update
 * the corresponding page hero. Recommended dimensions:
 *   Desktop: 2400 × 1350 px WebP (< 250 KB)
 *   Mobile:   900 × 1200 px WebP (< 140 KB)
 *
 * Until local WebP files are added to `/public/images/hero/`, each entry also
 * includes a bright high-resolution architectural fallback photo so the hero
 * stays vivid and never renders black.
 */

export const HERO_IMAGES = {
  home: {
    desktop: '/images/hero/home.webp',
    mobile: '/images/hero/home-mobile.webp',
    fallbackDesktop: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=85',
    fallbackMobile: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=82',
    alt: 'Bright contemporary luxury duplex villa exterior with warm architectural lighting'
  },
  about: {
    desktop: '/images/hero/about.webp',
    mobile: '/images/hero/about-mobile.webp',
    fallbackDesktop: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2400&q=85',
    fallbackMobile: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=82',
    alt: 'Architectural studio desk with bright daylight floor plans and drafting tools'
  },
  services: {
    desktop: '/images/hero/services.webp',
    mobile: '/images/hero/services-mobile.webp',
    fallbackDesktop: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=85',
    fallbackMobile: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=82',
    alt: 'Finished modern residence showcasing turnkey planning, construction and landscaping'
  },
  projects: {
    desktop: '/images/hero/projects.webp',
    mobile: '/images/hero/projects-mobile.webp',
    fallbackDesktop: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=85',
    fallbackMobile: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=82',
    alt: 'Sunlit modern villa portfolio residence with spacious balconies and glazing'
  },
  '3dview': {
    desktop: '/images/hero/3dview.webp',
    mobile: '/images/hero/3dview-mobile.webp',
    fallbackDesktop: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=85',
    fallbackMobile: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=82',
    alt: 'Crisp contemporary architectural home elevation for 3D visualization'
  },
  process: {
    desktop: '/images/hero/process.webp',
    mobile: '/images/hero/process-mobile.webp',
    fallbackDesktop: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2400&q=85',
    fallbackMobile: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=82',
    alt: 'Bright residential construction site with active civil engineering supervision'
  },
  insights: {
    desktop: '/images/hero/insights.webp',
    mobile: '/images/hero/insights-mobile.webp',
    fallbackDesktop: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=2400&q=85',
    fallbackMobile: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=82',
    alt: 'Daylit modern living room interior with clean architectural lines'
  },
  contact: {
    desktop: '/images/hero/contact.webp',
    mobile: '/images/hero/contact-mobile.webp',
    fallbackDesktop: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=85',
    fallbackMobile: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=82',
    alt: 'Welcoming contemporary home interior consultation space'
  }
};

export const HOME_SLIDESHOW_IMAGES = [
  {
    desktop: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=85',
    mobile: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=82',
    alt: 'Luxury duplex villa with bright dusk lighting'
  },
  {
    desktop: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=85',
    mobile: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=82',
    alt: 'Contemporary Vastu courtyard residence in warm daylight'
  },
  {
    desktop: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=2400&q=85',
    mobile: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=82',
    alt: 'Bright modern modular kitchen interior suite'
  }
];
