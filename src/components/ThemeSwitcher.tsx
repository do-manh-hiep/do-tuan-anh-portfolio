import { useEffect, useRef, useState } from 'react';

export type EditorialTheme = 'light' | 'warm' | 'dark';

const THEME_OPTIONS: { id: EditorialTheme; label: string; swatch: string }[] = [
  { id: 'light', label: 'Light', swatch: '#ffffff' },
  { id: 'warm', label: 'Warm', swatch: '#f2ede4' },
  { id: 'dark', label: 'Dark', swatch: '#202227' },
];

const STORAGE_KEY = 'katem-editorial-theme';

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<EditorialTheme>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem(STORAGE_KEY) as EditorialTheme | null;
    return saved === 'warm' || saved === 'dark' ? saved : 'light';
  });
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const activeOption = THEME_OPTIONS.find((item) => item.id === theme) ?? THEME_OPTIONS[0];

  return (
    <div className="katem-theme-dropdown" ref={containerRef}>
      <button
        type="button"
        className="katem-theme-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Chọn giao diện màu"
      >
        <span
          className="katem-theme-swatch"
          style={{ backgroundColor: activeOption.swatch }}
          aria-hidden="true"
        />
        <span>{activeOption.label}</span>
        <svg
          className={`katem-theme-chevron ${open ? 'is-open' : ''}`}
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2.5 4.5L6 8L9.5 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div className="katem-theme-menu" role="menu">
          {THEME_OPTIONS.map((option) => {
            const isSelected = option.id === theme;
            return (
              <button
                key={option.id}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                className={`katem-theme-option ${isSelected ? 'is-selected' : ''}`}
                onClick={() => {
                  setTheme(option.id);
                  setOpen(false);
                }}
              >
                <span
                  className="katem-theme-swatch"
                  style={{ backgroundColor: option.swatch }}
                  aria-hidden="true"
                />
                <span className="katem-theme-option-label">{option.label}</span>
                {isSelected && (
                  <span className="katem-theme-check" aria-hidden="true">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}