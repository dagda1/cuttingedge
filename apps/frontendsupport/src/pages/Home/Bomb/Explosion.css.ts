import { vars } from '@cutting/component-library';
import { style } from '@vanilla-extract/css';

import { mobile } from '~/design/media';
import { ease, nudge } from '~/design/motion.css';
import { textSize } from '~/design/textSize';

import { boomed } from './Bomb.css';

export const ring = style({
  position: 'absolute',
  left: '50%',
  top: '57%',
  width: '10px',
  height: '10px',
  margin: '-5px',
  borderRadius: '50%',
  border: `3px solid ${vars.foregroundColor.promote}`,
  opacity: 0,
  pointerEvents: 'none',
});

export const flash = style({
  position: 'absolute',
  inset: 0,
  background: '#fff',
  opacity: 0,
  pointerEvents: 'none',
  zIndex: 3,
});

export const bit = style({
  position: 'absolute',
  left: '50%',
  top: '57%',
  fontFamily: vars.fontFamily.mono,
  fontSize: vars.fluidSize.code,
  whiteSpace: 'nowrap',
  pointerEvents: 'none',
  opacity: 0,
  zIndex: 2,
});

export const boomText = style({
  position: 'absolute',
  inset: 0,
  display: 'grid',
  placeContent: 'center',
  textAlign: 'center',
  opacity: 0,
  scale: '1.5',
  textTransform: 'uppercase',
  pointerEvents: 'none',
  selectors: {
    [`${boomed} &`]: {
      opacity: 1,
      scale: '1',
      transition: `opacity .25s .12s, scale .9s ${ease} .12s`,
    },
  },
});

export const boomWord = style({
  fontFamily: vars.fontFamily.serif,
  fontStyle: 'italic',
  fontWeight: 400,
  fontSize: vars.displaySize.giant,
  lineHeight: 0.8,
  letterSpacing: '-0.04em',
  display: 'block',
});

export const boomLine = style({
  fontSize: vars.displaySize.xxsmall,
  letterSpacing: '-0.02em',
  marginTop: '1.2vw',
  '@media': {
    [mobile]: { fontSize: vars.displaySize.small },
  },
});

export const cue = style([
  textSize('xsmall'),
  {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: '3.5%',
    textAlign: 'center',
    fontWeight: 500,
    letterSpacing: '.14em',
    textTransform: 'uppercase',
    zIndex: 4,
    transition: 'opacity .4s',
    selectors: {
      [`${boomed} &`]: { opacity: 0 },
    },
  },
]);

export const cueText = style({
  display: 'inline-block',
  animation: `${nudge} 1.4s ease-in-out infinite`,
});
