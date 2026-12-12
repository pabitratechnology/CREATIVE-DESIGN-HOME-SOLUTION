import { Link } from 'react-router-dom';
import '../css/pages/notFound.css';

export default function NotFoundPage() {
  return (
    <section className="sec dk">
      <div className="w not-found-page">
        <span className="eye">404 · Page not found</span>
        <h1>This space <em>doesn’t exist</em> yet.</h1>
        <p>This page isn’t part of the plan. Let’s get you back to the home page or help you find a service.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 18 }}>
          <Link className="btn btn-gold" to="/">Go to Home</Link>
          <Link className="btn b2" to="/services">Browse Services</Link>
        </div>
      </div>
    </section>
  );
}
