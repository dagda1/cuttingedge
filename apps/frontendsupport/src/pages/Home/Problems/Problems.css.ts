import { vars } from '@cutting/component-library';
import { style } from '@vanilla-extract/css';

import { gutter } from '~/design/layout';
import { mobile, reducedMotion } from '~/design/media';

export const problems = style({
  padding: `6vw ${gutter} 14vw 36.5vw`,
  fontSize: vars.fluidSize.small,
  lineHeight: 1.22,
  letterSpacing: '-0.02em',
  fontWeight: 400,
  listStyle: 'none',
  '@media': {
    [mobile]: { paddingLeft: `${gutter}` },
  },
});

export const lit = style({});

export const problem = style({
  opacity: 0.28,
  transition: 'opacity .5s',
  padding: '.28em 0',
  borderBottom: `1px solid ${vars.borderColor.inverse}`,
  '::before': {
    content: '"*"',
    display: 'inline-block',
    width: '1.1em',
  },
  selectors: {
    [`${lit} &`]: { opacity: 1 },
    '&:nth-child(2)': { transitionDelay: '.26s' },
    '&:nth-child(3)': { transitionDelay: '.52s' },
    '&:nth-child(4)': { transitionDelay: '.78s' },
    '&:nth-child(5)': { transitionDelay: '1.04s' },
    '&:nth-child(6)': { transitionDelay: '1.3s' },
  },
  '@media': {
    [reducedMotion]: { opacity: 1 },
  },
});
