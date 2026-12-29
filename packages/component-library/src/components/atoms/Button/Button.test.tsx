import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { ButtonProps } from './Button';
import { Button } from './Button';

const wrap = (props: Partial<ButtonProps> = {}) => render(<Button {...{ children: 'Click Me!', ...props }} />);

describe('Button', () => {
  it('should render a button and text', () => {
    const { getByTestId } = wrap({ dataSelector: 'button' });

    const button = getByTestId('button') as HTMLButtonElement;

    expect(button.type).toBe('button');
  });

  it('should assign a click handler', () => {
    const onClick = vi.fn();
    const { getByTestId } = wrap({ onClick, dataSelector: 'button' });

    fireEvent.click(getByTestId('button'));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('should add a data-testid', () => {
    const { getByTestId } = wrap({ dataSelector: 'the-button' });

    const button = getByTestId('the-button') as HTMLButtonElement;

    expect(button).toBeDefined();
  });

  it('should add aria-label and aria-labelledby attributes', () => {
    const { getByLabelText } = wrap({
      ariaLabel: 'label',
      ariaLabelledBy: 'labelled by',
    });

    const button = getByLabelText('label') as HTMLButtonElement;

    expect(button.getAttribute('aria-labelledby')).toBe('labelled by');
  });
});
