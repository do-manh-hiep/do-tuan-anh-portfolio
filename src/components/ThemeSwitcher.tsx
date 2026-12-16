import { useEffect, useRef, useState } from 'react';

export type SiteTheme = 'light' | 'warm' | 'dark';

const OPTIONS: { id: SiteTheme; label: string; swatch: string }[] = [
  { id: 'warm', label: 'Warm', swatch: '#f2ede4' },
  { id: 'light', label: 'Light', swatch: '#ffffff' },
  { id: 'dark', label: 'Dark', swatch: '#202227' },
];

const STORAGE_KEY = 'dta-theme';

function readTheme(): SiteTheme {
  if (typeof window === 'undefined') return 'warm';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'light' || saved === 'dark' || saved === 'warm' ? saved : 'warm';
}

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<SiteTheme>(readTheme);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const active = OPTIONS.find((o) => o.id === theme) ?? OPTIONS[0];

  return (
    <div className="theme" ref={ref}>
      <button
        type="button"
        className="theme__trigger"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Change color theme"
      >
        <span className="theme__swatch" style={{ backgroundColor: active.swatch }} aria-hidden="true" />
        <span>{active.label}</span>
      </button>
      {open && (
        <div className="theme__menu" role="menu">
          {OPTIONS.map((o) => (
            <button
              key={o.id}
              type="button"
              role="menuitemradio"
              aria-checked={o.id === theme}
              className={`theme__option ${o.id === theme ? 'is-selected' : ''}`}
              onClick={() => {
                setTheme(o.id);
                setOpen(false);
              }}
            >
              <span className="theme__swatch" style={{ backgroundColor: o.swatch }} aria-hidden="true" />
              <span>{o.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
