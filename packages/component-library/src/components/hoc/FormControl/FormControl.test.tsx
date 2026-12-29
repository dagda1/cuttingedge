import type { RenderResult } from '@testing-library/react';
import { render } from '@testing-library/react';
import type { HTMLAttributes } from 'react';
import type { TypeOf } from 'ts-expect';
import { expectType } from 'ts-expect';
import { describe, expect, it } from 'vitest';

import { TextArea } from '~/components/atoms/TextArea/TextArea';

import { Input } from '../../atoms/Input/Input';
import { FormControl } from './FormControl';
import type { FormControlProps, FormElementFromComponent } from './types';

const FormInput = FormControl(Input);

const wrap = (props?: Partial<FormControlProps<HTMLInputElement>>): RenderResult =>
  render(<FormInput value={props?.value} label="label" {...props} />);

describe('FormControl', () => {
  describe('types', () => {
    it('should type input element', () => {
      const _input = FormControl(Input);
      type I = FormElementFromComponent<typeof _input>;

      expectType<TypeOf<HTMLInputElement, I>>(true);

      const _textarea = FormControl(TextArea);
      type T = FormElementFromComponent<typeof _textarea>;

      expectType<TypeOf<HTMLTextAreaElement, T>>(true);

      const Div = (props: HTMLAttributes<HTMLDivElement>) => <div {...props}>Hello</div>;

      const _div = FormControl(Div);

      type D = FormElementFromComponent<typeof _div>;

      expectType<TypeOf<HTMLDivElement, D>>(true);
    });
  });

  it('should wrap component with label', () => {
    const { getByTestId } = wrap();

    expect(getByTestId('form-control-label').textContent).toBe('label');
  });

  it('should render an error state', () => {
    const { getByTestId } = wrap({ invalid: true, errorMessage: 'error' });

    getByTestId('form-control-error');
  });

  it('should be able to tag an error label', () => {
    const { getByTestId } = wrap({
      invalid: true,
      errorDataSelector: 'error-selector',
      errorMessage: 'Error',
    });

    expect(getByTestId('error-selector').textContent).toBe('Error:Error');
  });

  it('should add aria tags for invalid', () => {
    const { container } = wrap({ invalid: true });

    expect(container.querySelector('[aria-invalid=true]')).toBeTruthy();
  });

  it('should add additional markup to FormControl', () => {
    const { getByTestId } = wrap({ additionalLabel: <em>additional</em> });

    expect(getByTestId('form-control-label').querySelector('em')?.textContent).toBe('additional');
  });
});
