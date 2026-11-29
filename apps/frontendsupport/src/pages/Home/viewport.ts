import { setElementVars } from '@vanilla-extract/dynamic';
import { type RefObject, useEffect } from 'react';

import { vh } from './Home.css';

export function viewportHeight(): number {
  return Math.min(window.innerHeight, window.screen.height || window.innerHeight);
}

export function formatNumber(value: number): string {
  return Math.round(value).toLocaleString('en-GB');
}

export function useViewportHeight(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const update = (): void => setElementVars(element, { [vh]: `${viewportHeight()}px` });

    update();
    window.addEventListener('resize', update);

    return () => window.removeEventListener('resize', update);
  }, [ref]);
}
