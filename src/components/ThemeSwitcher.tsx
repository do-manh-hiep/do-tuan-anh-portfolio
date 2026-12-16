import { useEffect, useState } from 'react';

export type EditorialTheme = 'light' | 'warm' | 'dark';

const THEME_OPTIONS: { id: EditorialTheme; label: string }[] = [
  { id: 'light', label: 'Light' },
  { id: 'warm', label: 'Warm' },
  { id: 'dark', label: 'Dark' },
];

const STORAGE_KEY = 'katem-editorial-theme';

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<EditorialTheme>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem(STORAGE_KEY) as EditorialTheme | null;
    return saved === 'warm' || saved === 'dark' ? saved : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  return (
    <div className="katem-theme-switcher" role="group" aria-label="Switch editorial theme">
      {THEME_OPTIONS.map((option) => {
        const isActive = theme === option.id;
        return (
          <button
            key={option.id}
            type="button"
            className={`katem-theme-btn ${isActive ? 'is-active' : ''}`}
            onClick={() => setTheme(option.id)}
            aria-pressed={isActive}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}