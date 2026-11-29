import cs from 'classnames';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';

import * as styles from './MobileMenu.css';
import type { ChromeLink } from './SiteChrome';
import { label } from './text.css';
import { ThemeButton } from './ThemeButton';

interface MobileMenuProps {
  links: readonly ChromeLink[];
}

function useLockedScroll(locked: boolean): void {
  useEffect(() => {
    document.body.style.overflow = locked ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [locked]);
}

export function MobileMenu({ links }: MobileMenuProps): JSX.Element {
  const [open, setOpen] = useState(false);

  useLockedScroll(open);

  const close = (): void => setOpen(false);

  return (
    <>
      <button
        type="button"
        className={styles.button}
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        <span className={cs(styles.bar, { [styles.barOpen]: open })} />
        <span className={cs(styles.bar, { [styles.barOpen]: open })} />
        <span className={cs(styles.bar, { [styles.barOpen]: open })} />
      </button>
      {open && (
        <nav className={styles.panel}>
          <div className={styles.list}>
            {links.map((link) => (
              <Link key={link.label} className={styles.item} to={link.to} onClick={close}>
                {link.label}
              </Link>
            ))}
          </div>
          <Link className={cs(label, styles.call)} to="/contact" onClick={close}>
            Book a call ↗
          </Link>
          <div className={styles.theme}>
            <ThemeButton />
          </div>
        </nav>
      )}
    </>
  );
}
