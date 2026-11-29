import * as styles from './SiteChrome.css';
import { useThemeMode } from './useThemeMode';

const rays = [0, 45, 90, 135, 180, 225, 270, 315];

function SunIcon(): JSX.Element {
  return (
    <svg className={styles.themeIcon} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      {rays.map((angle) => (
        <line key={angle} x1="12" y1="2.5" x2="12" y2="5" transform={`rotate(${angle} 12 12)`} />
      ))}
    </svg>
  );
}

function MoonIcon(): JSX.Element {
  return (
    <svg className={styles.themeIcon} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.6 6.6 0 0 0 9.7 9.7z" />
    </svg>
  );
}

export function ThemeButton(): JSX.Element {
  const { mode, toggle } = useThemeMode();

  return (
    <button type="button" className={styles.themeButton} onClick={toggle} aria-label="Toggle theme">
      {mode === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
