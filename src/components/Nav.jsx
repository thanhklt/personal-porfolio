import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { contact } from '../data/profile.js';
import { BrandMark, Icon, LogoMark } from './Icons.jsx';

const links = [
  ['Home', '/', 'home'], ['About', '/about', 'user'], ['Projects', '/projects', 'layers'],
  ['Articles', '/articles', 'note'], ['Contact', '/contact', 'mail'],
];

export default function Nav({ theme, onThemeChange }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.key]);

  function closeOnEscape(event) {
    if (open && event.key === 'Escape') {
      setOpen(false);
      menuButton.current?.focus();
    }
  }

  const themeLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <header className="site-header shell" data-stage="0" onKeyDown={closeOnEscape}>
      <Link className="site-brand" to="/" aria-label="MyPortfolio home"><LogoMark /> MyPortfolio</Link>
      <button type="button" className="icon-button menu-button" ref={menuButton} aria-label={open ? 'Close menu' : 'Open menu'}
        aria-controls="primary-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>
      <nav id="primary-nav" className="site-nav" data-open={open} aria-label="Primary">
        {links.map(([label, to, icon]) => (
          <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>
            <span className="nav-icon"><Icon name={icon} size={17} /></span>{label}
          </NavLink>
        ))}
      </nav>
      <div className="header-actions">
        <button type="button" className="icon-button theme-button" onClick={onThemeChange} aria-label={themeLabel} title={themeLabel}>
          {theme === 'dark' ? <Sun size={20} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
        </button>
        {contact.github.url && (
          <a className="icon-button github-button" href={contact.github.url} aria-label="GitHub profile" target="_blank" rel="noreferrer">
            <BrandMark name="github" size={22} />
          </a>
        )}
      </div>
    </header>
  );
}
