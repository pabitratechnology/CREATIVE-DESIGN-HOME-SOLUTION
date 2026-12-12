/**
 * Editable placeholder data for newly added interactive modules.
 * Replace placeholder testimonials, build-tracker samples, and rates
 * with verified project figures whenever ready.
 */

export const VASTU_DIRECTIONS = [
  {
    key: 'N',
    label: 'North',
    short: 'Kuber (Wealth)',
    ideal: 'Living Room, Home Office, Treasury, Open Balcony',
    avoid: 'Heavy storage rooms or staircases blocking daylight',
    tip: 'Keep North walls lighter with large glazed openings to invite indirect daylight.'
  },
  {
    key: 'NE',
    label: 'North-East',
    short: 'Ishaan (Sacred)',
    ideal: 'Pooja Room, Meditation Corner, Underground Water Sump',
    avoid: 'Kitchen, toilets, septic tanks or heavy overhead loads',
    tip: 'Keep the North-East zone clean, open and slightly lower in elevation.'
  },
  {
    key: 'E',
    label: 'East',
    short: 'Indra (Vitality)',
    ideal: 'Main Entrance, Morning Sit-Out, Study Room, Verandah',
    avoid: 'Blank windowless facades or solid waste storage',
    tip: 'Morning sunlight from the East naturally sanitizes and brightens living spaces.'
  },
  {
    key: 'SE',
    label: 'South-East',
    short: 'Agni (Fire)',
    ideal: 'Kitchen, Electrical DB Panel, Inverter & Utility Area',
    avoid: 'Master bedroom or underground water tank',
    tip: 'Cook facing East with chimney exhaust vented cleanly through the East or South-East wall.'
  },
  {
    key: 'S',
    label: 'South',
    short: 'Yama (Stability)',
    ideal: 'Store Room, Staircase, Heavy Wardrobes, Utility Walls',
    avoid: 'Large uncovered water bodies or deep setbacks without shade',
    tip: 'Use deeper sunshades and thicker walls on the South side to cut summer heat gain.'
  },
  {
    key: 'SW',
    label: 'South-West',
    short: 'Nairutya (Strength)',
    ideal: 'Master Bedroom, Heavy Furniture, Overhead Water Tank',
    avoid: 'Main entrance, open borewell or corner cut',
    tip: 'Place the tallest and most solid mass of the home in the South-West zone.'
  },
  {
    key: 'W',
    label: 'West',
    short: 'Varuna (Gains)',
    ideal: 'Dining Room, Children’s Bedroom, Study or Guest Suite',
    avoid: 'Oversized unshaded glazing exposed to harsh afternoon sun',
    tip: 'Add louvers, vertical fins or pergola shading to block intense West heat in Odisha.'
  },
  {
    key: 'NW',
    label: 'North-West',
    short: 'Vayu (Movement)',
    ideal: 'Guest Bedroom, Parking Garage, Staircase, Utility Balcony',
    avoid: 'Master suite or heavy permanent vault storage',
    tip: 'Good cross-ventilation through the North-West keeps corridors fresh and airy.'
  }
];

export const CALCULATOR_RATES = {
  standard: { label: 'Standard', rate: 1650, note: 'Editable placeholder rate per sq. ft.' },
  premium: { label: 'Premium', rate: 2150, note: 'Editable placeholder rate per sq. ft.' },
  luxury: { label: 'Luxury', rate: 2800, note: 'Editable placeholder rate per sq. ft.' }
};

export const BOQ_BREAKDOWN = [
  { key: 'structure', label: 'Foundation & RCC Structure', pct: 34, color: '#E0A93B' },
  { key: 'masonry', label: 'Brickwork, Plaster & Waterproofing', pct: 18, color: '#F3D58B' },
  { key: 'mep', label: 'Electrical & Plumbing (MEP)', pct: 14, color: '#6F9482' },
  { key: 'finishes', label: 'Flooring, Tiles, Paint & Doors', pct: 22, color: '#C4673D' },
  { key: 'interiors', label: 'Kitchen & Contingency', pct: 12, color: '#26324D' }
];

/* Clearly labelled editable placeholders — replace with verified client quotes */
export const TESTIMONIAL_PLACEHOLDERS = [
  {
    id: 1,
    quote: '[Placeholder Testimonial — Replace with verified homeowner feedback about Vastu planning and 3D design clarity.]',
    name: 'Client Name (Placeholder)',
    role: 'Project Type · City, Odisha'
  },
  {
    id: 2,
    quote: '[Placeholder Testimonial — Replace with verified homeowner feedback about turnkey construction and BOQ transparency.]',
    name: 'Client Name (Placeholder)',
    role: 'Project Type · City, Odisha'
  },
  {
    id: 3,
    quote: '[Placeholder Testimonial — Replace with verified homeowner feedback about modular kitchen and finishing quality.]',
    name: 'Client Name (Placeholder)',
    role: 'Project Type · City, Odisha'
  }
];

export const BEFORE_AFTER_ITEMS = [
  {
    id: 'living-renovation',
    title: 'Living Room Concept Comparison (Editable Placeholder)',
    subtitle: 'Drag the slider to compare raw structural shell vs. finished warm modern interior.',
    beforeLabel: 'Before · Raw Stage',
    afterLabel: 'After · Finished Interior',
    beforeImg: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    afterImg: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
  }
];

export const BUILD_TRACKER_SAMPLE = [
  { stage: 'Soil & Vastu Layout', status: 'Completed', progress: 100, note: 'Editable placeholder milestone' },
  { stage: 'Foundation & Plinth Beam', status: 'Completed', progress: 100, note: 'Editable placeholder milestone' },
  { stage: 'Ground Floor RCC Slab', status: 'In Progress', progress: 68, note: 'Editable placeholder milestone' },
  { stage: 'MEP, Waterproofing & Tiling', status: 'Scheduled', progress: 0, note: 'Editable placeholder milestone' },
  { stage: 'Interiors & Final Handover', status: 'Scheduled', progress: 0, note: 'Editable placeholder milestone' }
];
