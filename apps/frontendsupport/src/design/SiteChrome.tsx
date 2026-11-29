import cs from 'classnames';
import { Link, NavLink } from 'react-router';

import * as styles from './SiteChrome.css';

export interface ChromeLink {
  label: string;
  to: string;
}

interface SiteChromeProps {
  links: readonly ChromeLink[];
}

function toggleTheme(): void {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
}

export function SiteChrome({ links }: SiteChromeProps): JSX.Element {
  return (
    <>
      <Link className={styles.mark} to="/" aria-label="frontendrescue">
        <span className={styles.letter}>F</span>
        <span className={styles.letter}>R</span>
      </Link>
      <nav className={styles.links}>
        {links.map((link) => (
          <NavLink
            key={link.label}
            to={link.to}
            className={({ isActive }) => cs(styles.link, { [styles.here]: isActive })}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <button type="button" className={styles.toggle} onClick={toggleTheme} aria-label="Switch light and dark">
        <span className={styles.knob} />
      </button>
    </>
  );
}
