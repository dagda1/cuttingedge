import { useEffect, useRef } from 'react';

import * as styles from './Article.css';

export function ReadingProgress(): JSX.Element {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = bar.current;

    if (!element) {
      return;
    }

    const update = (): void => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      element.style.transform = `scaleX(${progress})`;
    };

    update();
    window.addEventListener('scroll', update, { passive: true });

    return () => window.removeEventListener('scroll', update);
  }, []);

  return <div ref={bar} className={styles.progress} />;
}
