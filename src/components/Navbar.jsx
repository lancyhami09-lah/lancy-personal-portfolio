import { useEffect, useState } from 'react';
import { navLinks, site } from '../data/content.js';
import { useScrollSpy } from '../hooks/useScrollSpy.js';
import { MenuIcon, CloseIcon } from './Icons.jsx';

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu with Escape, lock page scroll while it is open
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close the menu if the window grows to desktop width
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1101px)');
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const linkProps = (id) => ({
    href: `#${id}`,
    onClick: () => setOpen(false),
    'aria-current': active === id ? 'true' : undefined,
  });

  return (
    <>
    <header className={`nav ${scrolled ? 'nav--solid' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="container nav__inner">
        <a href="#home" className="nav__brand" onClick={() => setOpen(false)}>
          {site.name.toUpperCase()}
        </a>

        <nav className="nav__links" aria-label="Primary">
          <ul>
            {navLinks.map((l) => (
              <li key={l.id}>
                <a {...linkProps(l.id)}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>
    </header>

      <nav
        id="mobile-menu"
        className={`nav__mobile ${open ? 'is-open' : ''}`}
        aria-label="Mobile"
        aria-hidden={!open}
      >
        <ul>
          {navLinks.map((l, i) => (
            <li key={l.id} style={{ '--i': i }}>
              <a {...linkProps(l.id)} tabIndex={open ? 0 : -1}>
                <span className="nav__mobile-num">{String(i + 1).padStart(2, '0')}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
