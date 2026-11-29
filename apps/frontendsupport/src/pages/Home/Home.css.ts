import { vars } from '@cutting/component-library';
import { createVar, style } from '@vanilla-extract/css';

import { gutter } from '~/design/layout';

export const vh = createVar();

export const home = style({
  vars: {
    [vh]: '100vh',
  },
});

export const dark = style({
  background: vars.backgroundColor.inverse,
  color: vars.foregroundColor.inverse,
  position: 'relative',
});

export const heading = style({
  padding: `0 ${gutter} 3vw`,
  fontWeight: 300,
  fontSize: vars.displaySize.hero,
  lineHeight: 0.9,
  letterSpacing: '-0.045em',
  textTransform: 'uppercase',
});

export const headingLine = style({
  display: 'block',
});

export const scallop = style({
  height: '9vw',
  background: `radial-gradient(circle at 50% 0, ${vars.backgroundColor.inverse} 0 4.6vw, transparent 4.7vw) 0 0 / 10vw 9vw repeat-x`,
  marginTop: '-1px',
});
