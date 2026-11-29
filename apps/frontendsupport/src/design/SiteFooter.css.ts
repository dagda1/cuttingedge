import { vars } from '@cutting/component-library';
import { style } from '@vanilla-extract/css';

import { textSize } from './textSize';

export const footer = style([
  textSize('small'),
  {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '2vw',
    flexWrap: 'wrap',
    padding: '2vw 2.6vw 2.6vw 6.5vw',
    fontWeight: 400,
    color: vars.foregroundColor.secondary,
  },
]);
