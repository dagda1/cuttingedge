import { resizeTo } from '@cutting/use-get-parent-size/testing';
import { act, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useContainerSize } from './useContainerSize';

function Container(): JSX.Element {
  const { containerRef, width, height } = useContainerSize({ debounceDelay: 0 });

  return (
    <div ref={containerRef} data-testid="container">
      {`${width} by ${height}`}
    </div>
  );
}

describe('useContainerSize', () => {
  it('starts at zero width and height', () => {
    render(<Container />);

    expect(screen.getByTestId('container').textContent).toBe('0 by 0');
  });

  it('returns the size the container is resized to', () => {
    render(<Container />);

    act(() => resizeTo(200, 100));

    expect(screen.getByTestId('container').textContent).toBe('200 by 100');
  });
});
