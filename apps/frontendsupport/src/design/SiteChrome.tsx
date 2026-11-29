import cs from 'classnames';
import { Link, NavLink } from 'react-router';

import { MobileMenu } from './MobileMenu';
import * as styles from './SiteChrome.css';
import { ThemeButton } from './ThemeButton';

export interface ChromeLink {
  label: string;
  to: string;
}

interface SiteChromeProps {
  links: readonly ChromeLink[];
}

export function SiteChrome({ links }: SiteChromeProps): JSX.Element {
  return (
    <>
      <Link className={styles.mark} to="/" aria-label="Frontend Rescue">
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
        <ThemeButton />
      </nav>
      <MobileMenu links={links} />
    </>
  );
}
