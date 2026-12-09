import { Link, matchPath, useLocation } from 'react-router-dom';
import Home from '../Home';
import Projects, { ProjectDetail } from '../Projects';
import Sidebar from '../Sidebar';
import './index.scss';

const pages = [
  {
    path: '/',
    title: 'Home',
    content: <Home />,
  },
  {
    path: '/projects',
    title: 'Projects',
    content: <Projects />,
  },
  {
    path: '/contact',
    title: 'Contact',
    content: <div className="portfolio-placeholder" />,
  },
];

export default function Layout() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  const projectMatch = matchPath('/projects/:slug', path);
  const activePage = pages.findIndex((page) => page.path === path);

  return (
    <div className="App">
      <Sidebar />

      <main className="portfolio-viewport">
        <span className="tags top-tags">&lt;body&gt;</span>

        {projectMatch ? (
          <ProjectDetail
            key={projectMatch.params.slug}
            slug={projectMatch.params.slug}
          />
        ) : activePage === -1 ? (
          <div className="portfolio-placeholder">
            <h1>Page not found</h1>
            <Link to="/">Back to Home</Link>
          </div>
        ) : (
          <div
            className="portfolio-track"
            style={{ transform: `translateY(-${activePage * 100}%)` }}
          >
            {pages.map(({ path: pagePath, title, content }, index) => (
              <section
                key={pagePath}
                className="page portfolio-panel"
                aria-label={title}
                inert={index !== activePage}
              >
                {content}
              </section>
            ))}
          </div>
        )}

        <span className="tags bottom-tags">
          &lt;/body&gt;
          <br />
          <span className="bottom-tag-html">&lt;/html&gt;</span>
        </span>
      </main>
    </div>
  );
}