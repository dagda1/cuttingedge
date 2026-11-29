import { style } from '@vanilla-extract/css';

import { mobile, palette, reducedMotion } from '~/design/tokens.css';

export const problems = style({
  padding: '6vw 2.6vw 14vw 36.5vw',
  fontSize: 'clamp(22px, 3.05vw, 46px)',
  lineHeight: 1.22,
  letterSpacing: '-0.02em',
  fontWeight: 400,
  listStyle: 'none',
  '@media': {
    [mobile]: { paddingLeft: '2.6vw' },
  },
});

export const lit = style({});

export const problem = style({
  opacity: 0.28,
  transition: 'opacity .5s',
  padding: '.28em 0',
  borderBottom: `1px solid ${palette.rule}`,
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
  },
  '@media': {
    [reducedMotion]: { opacity: 1 },
  },
});
