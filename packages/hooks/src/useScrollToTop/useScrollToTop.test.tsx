import { render } from '@testing-library/react';
import { useRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useScrollToTop } from './useScrollToTop';

describe('useScrollToTop', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.resetAllMocks();
    vi.clearAllTimers();
    vi.unstubAllGlobals();
  });

  it('should scroll to top on a new page', () => {
    let scrollPosition = [100, 100];

    vi.stubGlobal('scrollTo', (left: number, top: number) => {
      scrollPosition = [left, top];
    });

    function Comp(): JSX.Element {
      const ref = useRef<HTMLHeadingElement>(null);

      useScrollToTop({ ref });

      return (
        <h1 ref={ref} tabIndex={-1} data-testid="heading">
          Foo
        </h1>
      );
    }

    const { getByTestId } = render(<Comp />);

    vi.runAllTimers();

    expect(scrollPosition).toEqual([0, 0]);
    expect(document.activeElement).toBe(getByTestId('heading'));
  });
});
