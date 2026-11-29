import { type RefObject, useEffect, useRef, useState } from 'react';

const stagger = 90;

const revealKey = 'data-reveal';

export function useStaggeredReveal<T extends Element>(
  keys: readonly string[],
): [RefObject<T | null>, ReadonlySet<string>] {
  const container = useRef<T>(null);
  const [revealed, setRevealed] = useState<ReadonlySet<string>>(new Set());
  const signature = keys.join('|');

  useEffect(() => {
    const element = container.current;

    if (!element) {
      return;
    }

    const timers: number[] = [];

    const reveal = (key: string): void => setRevealed((current) => new Set(current).add(key));

    const onEntry = (entry: IntersectionObserverEntry, index: number): void => {
      const key = entry.target.getAttribute(revealKey);

      if (!entry.isIntersecting || key === null) {
        return;
      }

      timers.push(window.setTimeout(reveal, index * stagger, key));
      observer.unobserve(entry.target);
    };

    const observer = new IntersectionObserver((entries) => entries.forEach(onEntry), { threshold: 0.15 });

    element.querySelectorAll(`[${revealKey}]`).forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [signature]);

  return [container, revealed];
}
