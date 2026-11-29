import { createVar, style } from '@vanilla-extract/css';

import { palette } from '~/design/tokens.css';

export const vh = createVar();

export const home = style({
  vars: {
    [vh]: '100vh',
  },
});

export const dark = style({
  background: palette.black,
  color: palette.white,
  position: 'relative',
});

export const heading = style({
  padding: '0 2.6vw 3vw',
  fontWeight: 300,
  fontSize: '12.9vw',
  lineHeight: 0.9,
  letterSpacing: '-0.045em',
  textTransform: 'uppercase',
});

export const headingLine = style({
  display: 'block',
});

export const scallop = style({
  height: '9vw',
  background: `radial-gradient(circle at 50% 0, ${palette.black} 0 4.6vw, transparent 4.7vw) 0 0 / 10vw 9vw repeat-x`,
  marginTop: '-1px',
});
