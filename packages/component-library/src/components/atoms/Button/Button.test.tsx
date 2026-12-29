import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';

import type { ButtonProps } from './Button';
import { Button } from './Button';

const wrap = (props: Partial<ButtonProps> = {}) => render(<Button {...{ children: 'Click Me!', ...props }} />);

function ClickCounter(): JSX.Element {
  const [clicks, setClicks] = useState(0);

  return (
    <Button dataSelector="button" onClick={() => setClicks(clicks + 1)}>
      {clicks}
    </Button>
  );
}

describe('Button', () => {
  it('should render a button and text', () => {
    const { getByTestId } = wrap({ dataSelector: 'button' });

    const button = getByTestId('button') as HTMLButtonElement;

    expect(button.type).toBe('button');
  });

  it('should assign a click handler', async () => {
    const user = userEvent.setup();
    const { getByTestId } = render(<ClickCounter />);

    await user.click(getByTestId('button'));

    expect(getByTestId('button').textContent).toBe('1');
  });

  it('should add a data-testid', () => {
    const { getByTestId } = wrap({ dataSelector: 'the-button' });

    const button = getByTestId('the-button') as HTMLButtonElement;

    expect(button).toBeDefined();
  });

  it('should add aria-label and aria-labelledby attributes', () => {
    const { getByLabelText } = render(
      <>
        <span id="heading">Heading</span>
        <Button ariaLabel="label" ariaLabelledBy="heading">
          Click Me!
        </Button>
      </>,
    );

    expect(getByLabelText('label').tagName).toBe('BUTTON');
    expect(getByLabelText('Heading').tagName).toBe('BUTTON');
  });
});
