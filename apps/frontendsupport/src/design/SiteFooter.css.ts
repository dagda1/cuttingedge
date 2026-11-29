import { style } from '@vanilla-extract/css';

import { colors } from './tokens.css';

export const footer = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: '2vw',
  flexWrap: 'wrap',
  padding: '2vw 2.6vw 2.6vw 6.5vw',
  fontSize: '14px',
  fontWeight: 400,
  color: colors.grey,
});
