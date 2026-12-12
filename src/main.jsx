import './index.css';
import './css/global.css';
import './css/components/header.css';
import './css/components/footer.css';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';

// The Three.js viewer initializes only while its page is mounted.
createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>);
