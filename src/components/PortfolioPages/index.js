import { Link, useLocation } from 'react-router-dom';
import Home from '../Home';
import './index.scss';

const pages = [
  { path: '/', label: 'Home', content: <Home /> },
  {
    path: '/about',
    label: 'About',
    content: (
      <div className="portfolio-panel__content">
        <h1>About me</h1>
        <p>Full stack developer and AI researcher.</p>
        <Link to="/contact">Go to Contact ↓</Link>
      </div>
    ),
  },
  {
    path: '/contact',
    label: 'Contact',
    content: (
      <div className="portfolio-panel__content">
        <h1>Contact</h1>
        <Link to="/">Back to Home ↑</Link>
      </div>
    ),
  },
];

export default function PortfolioPages() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  const activeIndex = pages.findIndex((page) => page.path === path);

  if (activeIndex === -1) {
    return (
      <main className="portfolio-panel__content">
        <h1>Page not found</h1>
        <Link to="/">Back to Home</Link>
      </main>
    );
  }

  return (
    <main className="portfolio-viewport">
      <div
        className="portfolio-track"
        style={{ transform: `translateY(-${activeIndex * 100}%)` }}
      >
        {pages.map(({ path, label, content }, index) => (
          <section
            key={path}
            className="portfolio-panel"
            aria-label={label}
            inert={index !== activeIndex}
          >
            {content}
          </section>
        ))}
      </div>
    </main>
  );
}