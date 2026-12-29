import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { AlertProps } from './Alert';
import { Alert } from './Alert';

const wrap = (props: AlertProps) => render(<Alert {...props} />);

describe('<Alert />', () => {
  describe('success', () => {
    it('renders a success Alert', () => {
      const { getByRole } = wrap({ type: 'success', bannerHeading: 'bannerHeading', children: 'test' });

      expect(getByRole('alert')).toBeTruthy();
      expect(getByRole('heading', { level: 2 }).textContent).toBe('Success');
      expect(getByRole('alert').querySelector('p')?.textContent).toBe('bannerHeading');
    });
  });

  describe('error', () => {
    it('renders a error Alert', () => {
      const { getByRole } = wrap({ type: 'error', bannerHeading: 'bannerHeading', children: 'test' });

      expect(getByRole('alert')).toBeTruthy();
      expect(getByRole('heading', { level: 2 }).textContent).toBe('Error');
      expect(getByRole('alert').querySelector('p')?.textContent).toBe('bannerHeading');
    });
  });
});
