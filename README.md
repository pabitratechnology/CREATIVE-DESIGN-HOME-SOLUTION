# CREATIVE DESIGN & Home Solution (React + Vite)

```
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

- `src/App.jsx`: React Router route table and shared site layout
- `src/components/`: reusable header, footer, quick contact and modal components
- `src/pages/`: home, about, services, projects, 3D view, process, insights and contact pages
- `src/data/siteContent.js`: shared service, project and article content
- `src/css/`: shared styles, component styles and page-specific styles
- `src/viewer3d.js`: Three.js 3D building viewer (4 sample buildings)
- `src/pages/Calculator.jsx`: four-step construction estimate calculator with package selection, optional works, WhatsApp enquiry and PDF download
- `src/utils/createEstimatePdf.js`: on-demand PDF estimate generator

Service pages use `/services/:slug`; the main pages have dedicated routes such as `/about`, `/projects` and `/contact`.

The calculator package rates and optional-work amounts are indicative inputs; confirm and update them against current local pricing before using estimates as customer quotations.

Placeholders to replace: project details, article text, architect portrait (DM monogram), and the 3D sample buildings.
