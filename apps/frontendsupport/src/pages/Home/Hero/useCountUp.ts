import { useEffect, useState } from 'react';

import { usePrefersReducedMotion } from '~/design/usePrefersReducedMotion';

interface CountUpOptions {
  delay: number;
  duration: number;
}

export function useCountUp(target: number, { delay, duration }: CountUpOptions): number {
  const still = usePrefersReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (still) {
      return;
    }

    const start = performance.now() + delay;
    let frame = 0;

    const tick = (now: number): void => {
      const progress = Math.max(0, Math.min(1, (now - start) / duration));
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [still, target, delay, duration]);

  return still ? target : value;
}
