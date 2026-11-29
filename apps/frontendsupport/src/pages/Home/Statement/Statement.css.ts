import { style } from '@vanilla-extract/css';

import { ease, font, palette, reducedMotion } from '~/design/tokens.css';

export const statement = style({
  padding: '14vw 2.6vw 8vw',
  fontSize: '10.4vw',
  lineHeight: 0.93,
  letterSpacing: '-0.045em',
  textTransform: 'uppercase',
});

export const goal = style({
  borderTop: `1px solid ${palette.rule}`,
  paddingTop: '9vw',
  paddingBottom: '9vw',
});

export const row = style({
  display: 'block',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  padding: '.03em 0',
  selectors: {
    '&:nth-child(1)': { paddingLeft: '8vw' },
    '&:nth-child(2)': { paddingLeft: '21vw' },
    '&:nth-child(4)': { paddingLeft: '14vw' },
  },
});

export const rowIn = style({});

export const slide = style({
  display: 'inline-block',
  transform: 'translateY(110%)',
  transition: `transform 1.1s ${ease}`,
  selectors: {
    [`${rowIn} &`]: { transform: 'none' },
  },
  '@media': {
    [reducedMotion]: { transform: 'none' },
  },
});

export const inline = style({
  display: 'inline-block',
});

export const footnote = style({
  fontFamily: font.sans,
  fontSize: '.35em',
  verticalAlign: '.9em',
});
