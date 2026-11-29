import { style } from '@vanilla-extract/css';

import { ease, font, mobile, nudge, palette } from '~/design/tokens.css';

import { boomed } from './Bomb.css';

export const ring = style({
  position: 'absolute',
  left: '50%',
  top: '57%',
  width: '10px',
  height: '10px',
  margin: '-5px',
  borderRadius: '50%',
  border: `3px solid ${palette.flag}`,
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
  fontFamily: font.mono,
  fontSize: 'clamp(11px, 1.1vw, 16px)',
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
  fontFamily: font.serif,
  fontStyle: 'italic',
  fontWeight: 400,
  fontSize: '27vw',
  lineHeight: 0.8,
  letterSpacing: '-0.04em',
  display: 'block',
});

export const boomLine = style({
  fontSize: '2.6vw',
  letterSpacing: '-0.02em',
  marginTop: '1.2vw',
  '@media': {
    [mobile]: { fontSize: '4.4vw' },
  },
});

export const cue = style({
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: '3.5%',
  textAlign: 'center',
  fontSize: '13px',
  fontWeight: 500,
  letterSpacing: '.14em',
  textTransform: 'uppercase',
  zIndex: 4,
  transition: 'opacity .4s',
  selectors: {
    [`${boomed} &`]: { opacity: 0 },
  },
});

export const cueText = style({
  display: 'inline-block',
  animation: `${nudge} 1.4s ease-in-out infinite`,
});
