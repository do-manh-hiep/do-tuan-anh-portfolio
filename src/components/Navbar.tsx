import { useEffect, useState } from 'react';
import { NAV_LINKS, PERSON } from '../data';
import { ThemeSwitcher } from './ThemeSwitcher';

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`nav ${open ? 'is-open' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
          {PERSON.name}
        </a>

        <nav id="site-menu" className="nav__menu" aria-label="Main">
          <ul className="nav__links">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav__actions">
            <ThemeSwitcher />
            <a href="#contact" className="btn btn--solid btn--sm" onClick={() => setOpen(false)}>
              Contact me
            </a>
          </div>
        </nav>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
