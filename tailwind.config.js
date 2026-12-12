/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        slate: 'var(--slate)',
        'slate-line': 'var(--slate-line)',
        gold: 'var(--gold)',
        champagne: 'var(--champagne)',
        bronze: 'var(--bronze)',
        ivory: 'var(--ivory)',
        white: 'var(--white)',
        terracotta: 'var(--terracotta)',
        sage: 'var(--sage)',
        'text-dark-bg': 'var(--text-dark-bg)',
        'muted-dark-bg': 'var(--muted-dark-bg)',
        'text-light-bg': 'var(--text-light-bg)',
        'muted-light-bg': 'var(--muted-light-bg)'
      },
      backgroundImage: {
        'gold-gradient': 'var(--gold-gradient)'
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'Poppins', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
