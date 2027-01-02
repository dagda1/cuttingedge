import { act, render, renderHook } from '@testing-library/react';
import type { RefObject } from 'react';
import { useRef } from 'react';
import { beforeEach, describe, expect, it } from 'vitest';

import { resetResizeObservers, resizeObservers, resizeTo } from '../testing';
import type { ResizeObserverContentRect } from './types';
import { useParentSize } from './useParentSize';

function attachedRef(): RefObject<HTMLDivElement | null> {
  return { current: document.createElement('div') };
}

function Child({ parentRef }: { parentRef: RefObject<HTMLDivElement | null> }): JSX.Element {
  const { width } = useParentSize(parentRef, { initialValues: { width: 0 } });

  return <span data-testid="width">{width}</span>;
}

function Parent(): JSX.Element {
  const parentRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={parentRef}>
      <Child parentRef={parentRef} />
    </div>
  );
}

function Replaceable({ elementKey }: { elementKey: string }): JSX.Element {
  const ref = useRef<HTMLDivElement>(null);

  useParentSize(ref);

  return <div key={elementKey} ref={ref} data-testid={elementKey} />;
}

function Delayed({ ready }: { ready: boolean }): JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const { width } = useParentSize(ref, { initialValues: { width: 0 } });

  if (!ready) {
    return <div data-testid="loading">Loading at {width}</div>;
  }

  return (
    <div ref={ref} data-testid="width">
      {width}
    </div>
  );
}

beforeEach(() => {
  resetResizeObservers();
});

describe('useParentSize', () => {
  it('should use initial default contentRect', () => {
    const { result } = renderHook(() => useParentSize(attachedRef()));
    expect(result.current.width).toBeUndefined();
    expect(result.current.height).toBeUndefined();
  });

  it('should use user set initial dimensions', () => {
    const { result } = renderHook(() => useParentSize(attachedRef(), { initialValues: { width: 200, height: 200 } }));
    expect(result.current.width).toBe(200);
    expect(result.current.height).toBe(200);
  });

  it('should return the dimensions of an element', () => {
    const ref = attachedRef();
    const { result } = renderHook(() => useParentSize(ref));
    act(() => {
      resizeTo(200, 200);
    });
    expect(result.current.width).toBe(200);
    expect(result.current.height).toBe(200);
  });

  it('should apply transformation', () => {
    const ref = attachedRef();
    const { result } = renderHook(() =>
      useParentSize(ref, {
        transformFunc: ({ width, height }) => ({
          width: width && width > 0 ? width / 2 : 0,
          height: height && height > 0 ? height / 2 : 0,
        }),
      }),
    );
    act(() => {
      resizeTo(200, 200);
    });
    expect(result.current.width).toBe(100);
    expect(result.current.height).toBe(100);
  });

  it('should call the callback option', () => {
    const ref = attachedRef();
    const sizes: ResizeObserverContentRect[] = [];
    const callback = (size: ResizeObserverContentRect): void => {
      sizes.push(size);
    };
    renderHook(() => useParentSize(ref, { callback, maxDifference: -1, debounceDelay: 0 }));
    act(() => {
      resizeTo(200, 200);
    });
    expect(sizes).toHaveLength(1);
  });

  it('should keep one ResizeObserver across resizes', () => {
    const ref = attachedRef();
    renderHook(() => useParentSize(ref, { maxDifference: -1, debounceDelay: 0 }));
    act(() => {
      resizeTo(200, 200);
    });
    act(() => {
      resizeTo(400, 400);
    });
    expect(resizeObservers()).toHaveLength(1);
  });

  it('should measure an element that an ancestor attaches the ref to', () => {
    const { getByTestId } = render(<Parent />);
    act(() => {
      resizeTo(200, 100);
    });
    expect(getByTestId('width').textContent).toBe('200');
  });

  it('should observe the new element when the element is replaced', () => {
    const { rerender, getByTestId } = render(<Replaceable elementKey="first" />);
    rerender(<Replaceable elementKey="second" />);
    expect(resizeObservers()).toHaveLength(2);
    expect(resizeObservers()[0].disconnected).toBe(true);
    expect(resizeObservers()[1].observed).toEqual([getByTestId('second')]);
  });

  it('should not share a measured size with another hook instance', () => {
    const first = attachedRef();
    renderHook(() => useParentSize(first));
    act(() => {
      resizeTo(200, 100);
    });
    const second = attachedRef();
    const { result } = renderHook(() => useParentSize(second));
    expect(result.current.width).toBeUndefined();
  });

  it('should return the initial values while the ref is not attached to an element', () => {
    const { getByTestId } = render(<Delayed ready={false} />);
    expect(getByTestId('loading').textContent).toBe('Loading at 0');
    expect(resizeObservers()).toHaveLength(0);
  });

  it('should stop observing when the element is removed', () => {
    const { rerender } = render(<Delayed ready />);
    rerender(<Delayed ready={false} />);
    expect(resizeObservers()[0].disconnected).toBe(true);
  });

  it('should observe again when a removed element renders again', () => {
    const { rerender, getByTestId } = render(<Delayed ready />);
    rerender(<Delayed ready={false} />);
    rerender(<Delayed ready />);
    act(() => {
      resizeTo(200, 100);
    });
    expect(resizeObservers()).toHaveLength(2);
    expect(getByTestId('width').textContent).toBe('200');
  });

  it('should measure an element that renders after the first render', () => {
    const { rerender, getByTestId } = render(<Delayed ready={false} />);
    rerender(<Delayed ready />);
    act(() => {
      resizeTo(200, 100);
    });
    expect(getByTestId('width').textContent).toBe('200');
  });
});
