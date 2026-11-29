import { vars } from '@cutting/component-library';
import { style } from '@vanilla-extract/css';

import { gutter } from '~/design/layout';
import { mobile, reducedMotion } from '~/design/media';
import { ease } from '~/design/motion.css';

export const gate = style({
  padding: `1vw ${gutter} 10vw`,
  '@media': {
    [mobile]: { padding: `4vw ${gutter} 16vw` },
  },
});

export const terminal = style({
  fontFamily: vars.fontFamily.mono,
  fontSize: 'clamp(14px, 2.15vw, 34px)',
  lineHeight: 1.75,
  paddingLeft: '8vw',
  '@media': {
    [mobile]: {
      paddingLeft: 0,
      fontSize: '3.15vw',
    },
  },
});

export const author = style({
  color: vars.foregroundColor.faint,
  marginLeft: '1em',
  '@media': {
    [mobile]: {
      display: 'block',
      marginLeft: 0,
    },
  },
});

export const shown = style({});

export const fixed = style({});

export const check = style({
  display: 'grid',
  gridTemplateColumns: '7.6em 1.5em 1fr',
  opacity: 0,
  translate: '0 .5em',
  transition: `opacity .4s, translate .6s ${ease}`,
  selectors: {
    [`&${shown}`]: {
      opacity: 1,
      translate: 'none',
    },
  },
  '@media': {
    [mobile]: { gridTemplateColumns: '7.2em 1.4em 1fr' },
    [reducedMotion]: { transition: 'none' },
  },
});

export const name = style({
  color: vars.foregroundColor.faint,
});

export const mark = style({
  color: vars.foregroundColor.promote,
  selectors: {
    [`${fixed} &`]: { color: vars.foregroundColor.positive },
  },
});

export const message = style({
  color: vars.foregroundColor.promote,
  selectors: {
    [`${fixed} &`]: { color: 'inherit' },
  },
});

export const retry = style({
  color: vars.foregroundColor.faint,
  opacity: 0,
  transition: 'opacity .5s',
  selectors: {
    [`&${shown}`]: { opacity: 1 },
  },
});

export const passed = style({});

export const verdict = style({
  marginTop: '2.4vw',
  fontSize: vars.displaySize.xxlarge,
  lineHeight: 0.9,
  letterSpacing: '-0.045em',
  textTransform: 'uppercase',
  color: vars.foregroundColor.promote,
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  padding: '.03em 0',
  transition: 'color .4s',
  selectors: {
    [`&${passed}`]: { color: vars.foregroundColor.positive },
  },
});

export const verdictText = style({
  display: 'inline-block',
  transform: 'translateY(112%)',
  transition: `transform .9s ${ease}`,
  selectors: {
    [`${shown} &`]: { transform: 'none' },
  },
  '@media': {
    [reducedMotion]: { transition: 'none' },
  },
});
