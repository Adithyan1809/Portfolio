import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Analytics } from '@vercel/analytics/react';
import ErrorBoundary from './components/ErrorBoundary';
import Home from './pages/Home';
import './Portfolio.css';

const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ResumePilotPage = lazy(() => import('./pages/ResumePilotPage'));
const ProjectIrisPage = lazy(() => import('./pages/ProjectIrisPage'));
const MusteringSystemPage = lazy(() => import('./pages/MusteringSystemPage'));
const BlogIndex = lazy(() => import('./pages/BlogIndex'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const NowPage = lazy(() => import('./pages/NowPage'));
const UsesPage = lazy(() => import('./pages/UsesPage'));
const GardenPage = lazy(() => import('./pages/GardenPage'));
const LabPage = lazy(() => import('./pages/LabPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const ChatWidget = lazy(() => import('./components/ChatWidget'));

const mainLinks = [
  ['/projects', 'Work'],
  ['/blog', 'Writing'],
  ['/about', 'About'],
  ['/lab', 'Lab'],
];

const moreLinks = [
  ['/now', 'Now'],
  ['/uses', 'Uses'],
  ['/garden', 'Garden'],
  ['/contact', 'Contact'],
];

function SiteHeader() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <header className="folio-header">
      <div className="folio-width folio-header-inner">
        <Link to="/" className="folio-brand" aria-label="Adithyan Prakash, home">
          <span className="folio-mark" aria-hidden="true">AP<span>.</span></span> <span>Adithyan Prakash</span>
        </Link>
        <nav className="folio-nav" aria-label="Main navigation">
          {mainLinks.map(([path, label]) => <NavLink to={path} key={path}>{label}</NavLink>)}
        </nav>
        <div className="folio-header-actions">
          <button type="button" className="folio-theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link to="/contact" className="folio-header-contact">Contact <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="folio-footer">
      <div className="folio-width folio-footer-inner">
        <div>
          <p>Have a project in mind?</p>
          <Link className="folio-footer-title" to="/contact">Let’s talk. <ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="folio-footer-meta">
          <nav aria-label="More pages">
            {moreLinks.map(([path, label]) => <Link to={path} key={path}>{label}</Link>)}
          </nav>
          <div className="folio-footer-social">
            <a href="https://github.com/Adithyan1809" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={19} /></a>
            <a href="https://www.linkedin.com/in/adithyan-prakash/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin size={19} /></a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
          <small>Adithyan Prakash · Bengaluru, India</small>
        </div>
      </div>
    </footer>
  );
}

function PortfolioRoutes() {
  const { pathname, hash } = useLocation();
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      mainRef.current?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return (
    <main id="main-content" ref={mainRef} tabIndex={-1}>
      <ErrorBoundary key={pathname}>
        <Suspense fallback={<p className="folio-width folio-loading" role="status">Loading…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/iris" element={<ProjectIrisPage />} />
            <Route path="/projects/project-iris" element={<ProjectIrisPage />} />
            <Route path="/projects/resumepilot" element={<ResumePilotPage />} />
            <Route path="/projects/mustering-system" element={<MusteringSystemPage />} />
            <Route path="/blog" element={<BlogIndex />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/now" element={<NowPage />} />
            <Route path="/uses" element={<UsesPage />} />
            <Route path="/garden" element={<GardenPage />} />
            <Route path="/lab" element={<LabPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={
              <div className="folio-width folio-page-title">
                <h1>Page not found</h1>
                <p>This address doesn’t point to a page.</p>
                <Link className="folio-button" to="/">Back home <ArrowDownRight size={16} aria-hidden="true" /></Link>
              </div>
            } />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </main>
  );
}

export default function PortfolioApp() {
  return (
    <BrowserRouter>
      <div className="folio">
        <a className="folio-skip" href="#main-content">Skip to content</a>
        <SiteHeader />
        <PortfolioRoutes />
        <SiteFooter />
        <Suspense fallback={null}><ChatWidget /></Suspense>
        <Analytics />
      </div>
    </BrowserRouter>
  );
}
