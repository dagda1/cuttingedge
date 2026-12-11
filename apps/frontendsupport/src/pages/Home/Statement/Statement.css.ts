import { vars } from '@cutting/component-library';
import { style } from '@vanilla-extract/css';

import { gutter } from '~/design/layout';
import { mobile, reducedMotion } from '~/design/media';
import { ease } from '~/design/motion.css';

export const statement = style({
  padding: `14vw ${gutter} 8vw`,
  fontSize: vars.displaySize.xxlarge,
  lineHeight: 0.93,
  letterSpacing: '-0.045em',
  textTransform: 'uppercase',
});

export const goal = style({
  borderTop: `1px solid ${vars.borderColor.inverse}`,
  paddingTop: '9vw',
  paddingBottom: '9vw',
});

export const guard = style({
  borderTop: `1px solid ${vars.borderColor.inverse}`,
  paddingTop: '9vw',
  paddingBottom: '7vw',
});

export const key = style({
  color: vars.foregroundColor.positive,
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
  fontFamily: vars.fontFamily.text,
  fontSize: '.35em',
  verticalAlign: '.9em',
});

export const sub = style({
  marginTop: '3.2vw',
  paddingLeft: '14vw',
  fontSize: 'clamp(20px, 2.6vw, 40px)',
  lineHeight: 1.2,
  letterSpacing: '-0.02em',
  textTransform: 'none',
  fontWeight: 400,
  color: vars.foregroundColor.muted,
  '@media': {
    [mobile]: {
      marginTop: '6vw',
      paddingLeft: 0,
      fontSize: '5vw',
    },
  },
});

export const offer = style({
  paddingTop: '9vw',
  paddingBottom: '9vw',
});

export const book = style({
  display: 'inline-block',
  marginTop: '3.2vw',
  marginLeft: '14vw',
  fontSize: 'clamp(20px, 2.6vw, 40px)',
  lineHeight: 1.2,
  letterSpacing: '-0.02em',
  textTransform: 'none',
  fontWeight: 400,
  color: 'inherit',
  textDecoration: 'underline',
  textUnderlineOffset: '.2em',
  '@media': {
    [mobile]: {
      marginTop: '6vw',
      marginLeft: 0,
      fontSize: '5vw',
    },
  },
});

export const measures = style({
  listStyle: 'none',
  margin: '3vw 0 4vw',
  padding: '0 0 0 8vw',
  maxWidth: '60vw',
  fontSize: vars.fluidSize.small,
  lineHeight: 1.22,
  letterSpacing: '-0.02em',
  textTransform: 'none',
  fontWeight: 400,
  '@media': {
    [mobile]: {
      margin: '6vw 0 8vw',
      paddingLeft: 0,
      maxWidth: 'none',
    },
  },
});

export const measure = style({
  padding: '.28em 0',
  borderBottom: `1px solid ${vars.borderColor.inverse}`,
  '::before': {
    content: '"*"',
    display: 'inline-block',
    width: '1.1em',
  },
});
