import { lazy, Suspense } from 'react';
import { Link, Outlet, Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import QuickContact from './components/QuickContact.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import Preloader from './components/Preloader.jsx';
import SmoothScroll from './components/SmoothScroll.jsx';
import RouteCurtain from './components/RouteCurtain.jsx';

/* Route-level code splitting for faster initial load & Lighthouse score */
const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const ServicesPage = lazy(() => import('./pages/ServicesPage.jsx'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage.jsx'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage.jsx'));
const View3DPage = lazy(() => import('./pages/View3DPage.jsx'));
const ProcessPage = lazy(() => import('./pages/ProcessPage.jsx'));
const InsightsPage = lazy(() => import('./pages/InsightsPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

function FinalCtaBand() {
  return (
    <section className="final-page-cta" aria-label="Request an estimate or chat on WhatsApp">
      <div className="w final-page-cta-inner">
        <div>
          <span className="eye">Ready to Build?</span>
          <h2>Plan Your Home With <em>Complete Clarity</em></h2>
          <p>Get an itemised construction estimate or talk directly with Er. Dillip Ku. Mohanty.</p>
        </div>
        <div className="final-page-cta-btns">
          <Link to="/services/construction-cost-estimation" className="btn btn-gold">
            Get Estimate →
          </Link>
          <a
            href="https://wa.me/917978032577"
            className="btn b2"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}

function PageFallback() {
  return (
    <div style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', color: 'var(--gold-lt)' }} role="status">
      Loading…
    </div>
  );
}

function SiteLayout() {
  return (
    <SmoothScroll>
      <div className="app-shell">
        <div className="film-grain" aria-hidden="true" />
        <Preloader />
        <RouteCurtain />
        <CustomCursor />
        <Header />
        <QuickContact />
        <main className="site-content">
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </main>
        <FinalCtaBand />
        <Footer />
      </div>
    </SmoothScroll>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:slug" element={<ServiceDetailPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="view3d" element={<View3DPage />} />
        <Route path="process" element={<ProcessPage />} />
        <Route path="insights" element={<InsightsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
