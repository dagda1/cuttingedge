import { fetch } from 'cross-fetch';

global.fetch = fetch;
globalThis.fetch = fetch;

function scrollTo(options?: ScrollToOptions): void;
function scrollTo(left: number, top: number): void;
function scrollTo(first?: ScrollToOptions | number, second?: number): void {
  const left = typeof first === 'number' ? first : (first?.left ?? 0);
  const top = typeof first === 'number' ? (second ?? 0) : (first?.top ?? 0);

  Object.defineProperties(window, {
    scrollX: { value: left, configurable: true },
    scrollY: { value: top, configurable: true },
  });
}

if (typeof window !== 'undefined') {
  window.scrollTo = scrollTo;
}
