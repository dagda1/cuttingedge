import { renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useInterval } from './useInterval';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe('useInterval()', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should fire the callback function (1)', async () => {
    const timeout = 500;
    const counter = createCounter();
    renderHook(() => useInterval(counter.increment, timeout));
    await sleep(timeout);
    expect(counter.count()).toBe(1);
  });

  it('should fire the callback function (2)', async () => {
    const timeout = 500;
    const earlyTimeout = 400;
    const counter = createCounter();
    renderHook(() => useInterval(counter.increment, timeout));
    await sleep(earlyTimeout);
    expect(counter.count()).toBe(0);
  });

  it('should fire the callback function on every interval', () => {
    const timeout = 1200;
    vi.useFakeTimers();
    const counter = createCounter();
    renderHook(() => useInterval(counter.increment, timeout));
    vi.advanceTimersByTime(timeout * 3);
    expect(counter.count()).toBe(3);
  });

  it('should stop firing the callback function on unmount', () => {
    const timeout = 1200;
    vi.useFakeTimers();
    const counter = createCounter();
    const { unmount } = renderHook(() => useInterval(counter.increment, timeout));
    unmount();
    vi.advanceTimersByTime(timeout * 3);
    expect(counter.count()).toBe(0);
  });
});

function createCounter() {
  let calls = 0;

  return {
    increment: (): void => {
      calls += 1;
    },
    count: (): number => calls,
  };
}
