import { vars } from '@cutting/component-library';
import { style } from '@vanilla-extract/css';

import { textSize } from './textSize';

export const it = style({
  fontFamily: vars.fontFamily.serif,
  fontStyle: 'italic',
  fontWeight: 400,
  fontSize: '1.1em',
  letterSpacing: '-0.02em',
  wordSpacing: '.16em',
});

export const label = style([
  textSize('small'),
  {
    fontWeight: 500,
    letterSpacing: '.14em',
    textTransform: 'uppercase',
  },
]);
