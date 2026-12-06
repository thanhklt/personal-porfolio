import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, CodeXml } from 'lucide-react';
import Nav from './components/Nav.jsx';
import CursorSwarm from './components/CursorSwarm.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import Articles from './pages/Articles.jsx';
import Contact from './pages/Contact.jsx';
import Detail from './pages/Detail.jsx';
import { projects } from './data/projects.js';
import { articles, featuredArticle } from './data/articles.js';

const pageNames = { '/': 'home', '/about': 'about', '/contact': 'contact', '/projects': 'projects', '/articles': 'articles' };
const articleEntries = [featuredArticle, ...articles];

function NotFound() {
  return (
    <section className="not-found panel" data-stage="1">
      <CodeXml size={40} aria-hidden="true" />
      <p>404</p>
      <h1>Page not found</h1>
      <p>The page you’re looking for may have moved.</p>
      <Link to="/" className="button button-primary"><ArrowLeft size={18} /> Back to Home</Link>
    </section>
  );
}

function DetailRoute({ type }) {
  const { slug } = useParams();
  const entries = type === 'projects' ? projects : articleEntries;
  const entry = entries.find(item => item.slug === slug);
  return entry ? <Detail entry={entry} type={type} /> : <NotFound />;
}

export default function App() {
  const location = useLocation();
  const initialLocation = useRef(location.key);
  const lastLocation = useRef(location.key);
  const main = useRef(null);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  const [intro, setIntro] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const finishIntro = useCallback(() => setIntro(false), []);
  const playing = intro && location.key === initialLocation.current;

  const pathname = location.pathname.replace(/\/+$/, '') || '/';
  const [, rootSegment, slug, extraSegment] = pathname.split('/');
  const rootPath = '/' + rootSegment.toLowerCase();
  const page = pageNames[pathname.toLowerCase()] ?? 'detail';
  const accent = rootPath === '/projects' || rootPath === '/articles' ? 'green' : 'cyan';

  useLayoutEffect(() => {
    if (lastLocation.current === location.key) return;
    lastLocation.current = location.key;
    finishIntro();
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [location.key, finishIntro]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0a0c19' : '#f3f7fd';
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const lookup = rootPath === '/projects' ? projects : rootPath === '/articles' ? articleEntries : [];
    const detailTitle = slug && extraSegment === undefined ? lookup.find(item => item.slug === slug)?.title : undefined;
    const name = page === 'detail' ? detailTitle ?? 'Page not found' : page[0].toUpperCase() + page.slice(1);
    document.title = page === 'home' ? 'Thanh Nguyen · Backend Engineer' : `${name} · Thanh Nguyen`;
  }, [page, rootPath, slug, extraSegment]);

  const skipIntro = useCallback(() => {
    finishIntro();
    requestAnimationFrame(() => main.current?.focus({ preventScroll: true }));
  }, [finishIntro]);

  return (
    <div className="site" data-page={page} data-accent={accent} data-intro={playing ? '' : undefined}>
      <div className="background-art" aria-hidden="true">
        <i className="dot-field" />
        {page === 'projects' && <i className="dot-field dot-field-start" />}
      </div>
      {playing && <CursorSwarm onFinish={finishIntro} onSkip={skipIntro} />}
      <div className="site-content" inert={playing}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Nav theme={theme} onThemeChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
        <main className="shell main-content" id="main-content" ref={main} tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<DetailRoute type="projects" />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/articles/:slug" element={<DetailRoute type="articles" />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
