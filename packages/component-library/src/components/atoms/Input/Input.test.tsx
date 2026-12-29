import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';

import { Input } from './Input';

const wrap = (props = {}) => render(<Input {...props} />);

function LastKey(): JSX.Element {
  const [lastKey, setLastKey] = useState('');

  return (
    <>
      <Input data-testid="input" onKeyDown={(event) => setLastKey(event.key)} />
      <output data-testid="last-key">{lastKey}</output>
    </>
  );
}

describe('<Input />', () => {
  it('renders text input by default', () => {
    const { container } = wrap();

    expect(container.querySelector('input[type="text"]')).toBeTruthy();
  });

  it('should handle keyDown', async () => {
    const user = userEvent.setup();
    const { getByTestId } = render(<LastKey />);

    await user.type(getByTestId('input'), '{Enter}');

    expect(getByTestId('last-key').textContent).toBe('Enter');
  });
});
