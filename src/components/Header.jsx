import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV, SITE } from '../data/content.js';
import { asset } from '../utils/asset.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]); // close the mobile menu after navigating

  return (
    <>
      <div className="top-strip" />
      <header className="site-header">
        <Link className="brand" to="/">
          <img src={asset('images/logo.svg')} alt={`${SITE.name} logo`} />
          <div className="brand-text">
            <span className="name">{SITE.name}</span>
            <span className="aff">{SITE.tagline}</span>
          </div>
        </Link>
      </header>
      <nav className={`main-nav${open ? ' open' : ''}`} aria-label="Main">
        <button className="menu-toggle" type="button" aria-expanded={open} aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <i className="fa-solid fa-bars" /> Menu
        </button>
        <ul>
          {NAV.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} className={({ isActive }) => (isActive ? 'active' : undefined)}>{item.label}</NavLink>
              {item.sub && (
                <div className="sub">
                  {item.sub.map((s) => <Link key={s.to} to={s.to}>{s.label}</Link>)}
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}


