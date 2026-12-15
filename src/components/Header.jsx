import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

const links = (onPick) =>
  NAV_LINKS.map((link) => (
    <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={onPick}>
      {link.label}
    </NavLink>
  ));

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close on navigation, so following a link never leaves the panel covering.
  useEffect(() => setOpen(false), [pathname]);

  // Close on Escape, and stop the page scrolling behind the open panel.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className={open ? 'nav-open' : undefined}>
        <NavLink to="/" className="logo-wrap">
          {/* Above the fold and part of the LCP — must not be lazy. */}
          <img src="/images/service-link-pakistan.png" alt="Service Link Pakistan" fetchPriority="high" decoding="async" />
        </NavLink>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>

        <nav className="nav-desktop" aria-label="Primary">{links()}</nav>
      </header>

      {/*
        The mobile panel is a SIBLING of <header>, not a child, and that is
        deliberate. The header carries a transform for its scroll-retract
        animation, and a transformed (or will-change: transform) ancestor
        becomes the containing block for position: fixed descendants — which
        sized this panel to the 97px header and pushed the first links off
        screen. Outside the header, `fixed` resolves against the viewport.
      */}
      <nav
        id="mobile-nav"
        className={`nav-mobile${open ? ' is-open' : ''}`}
        aria-label="Primary"
        aria-hidden={!open}
      >
        {links(() => setOpen(false))}
      </nav>
    </>
  );
}
