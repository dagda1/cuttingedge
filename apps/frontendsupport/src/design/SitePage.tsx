import cs from 'classnames';
import { type ReactNode, useEffect, useState } from 'react';

import * as styles from './SitePage.css';

interface SitePageProps {
  children: ReactNode;
}

export function SitePage({ children }: SitePageProps): JSX.Element {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setLoaded(true));
    });

    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, []);

  return <div className={cs(styles.page, { [styles.loaded]: loaded })}>{children}</div>;
}
