import { globalStyle, keyframes, style } from '@vanilla-extract/css';

import { loaded } from '~/design/SitePage.css';
import { ease, font, mobile, nudge, palette, reducedMotion } from '~/design/tokens.css';

import { vh } from '../Home.css';

export const hero = style({
  minHeight: vh,
  padding: '4.6vw 2.6vw 3vw',
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  '@media': {
    [mobile]: { paddingTop: '26vw' },
  },
});

export const title = style({
  fontWeight: 300,
  fontSize: `min(12.9vw, calc(${vh} * .224))`,
  lineHeight: 0.9,
  letterSpacing: '-0.045em',
  textTransform: 'uppercase',
});

export const line = style({
  display: 'flex',
  alignItems: 'center',
  gap: '2.2vw',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  padding: '.04em 0 .02em',
  selectors: {
    '&:nth-child(1)': { paddingLeft: '9.5vw' },
    '&:nth-child(2)': { paddingLeft: '5vw' },
  },
});

globalStyle(`${line} > *`, {
  transform: 'translateY(115%)',
  transition: `transform 1.2s ${ease}`,
  '@media': {
    [reducedMotion]: { transform: 'none' },
  },
});

globalStyle(`${loaded} ${line} > *`, {
  transform: 'none',
});

globalStyle(`${line}:nth-child(2) > *`, { transitionDelay: '.09s' });
globalStyle(`${line}:nth-child(3) > *`, { transitionDelay: '.18s' });
globalStyle(`${line}:nth-child(4) > *`, { transitionDelay: '.27s' });

export const arrow = style({
  fontWeight: 300,
  display: 'inline-block',
  animation: `${nudge} 2.2s ease-in-out infinite`,
});

export const aside = style({
  position: 'absolute',
  right: '4.6vw',
  top: 'calc(50% - 11vw)',
  width: '13.5em',
  fontSize: '15px',
  lineHeight: 1.3,
  fontWeight: 400,
  textIndent: '-1em',
  paddingLeft: '1em',
  opacity: 0,
  transition: 'opacity 1s .8s',
  selectors: {
    [`${loaded} &`]: { opacity: 1 },
  },
  '@media': {
    [mobile]: {
      position: 'static',
      margin: '8vw 0 0 2vw',
    },
    [reducedMotion]: { opacity: 1 },
  },
});

export const tile = style({
  flex: 'none',
  width: '1.42em',
  height: '.82em',
  background: palette.black,
  color: palette.white,
  overflow: 'hidden',
  position: 'relative',
  fontFamily: font.mono,
  letterSpacing: 0,
  textTransform: 'none',
  transition: `scale .5s ${ease}`,
  selectors: {
    '&:hover': { scale: '1.06' },
  },
});

export const tileText = style({
  position: 'absolute',
  inset: 0,
  fontSize: '.068em',
  lineHeight: 1.75,
  padding: '.9em 1.2em',
  whiteSpace: 'pre',
});

const roll = keyframes({
  to: { transform: 'translateY(-50%)' },
});

export const rolling = style({
  animation: `${roll} 7s linear infinite`,
});

export const tick = style({
  color: palette.tick,
  fontStyle: 'normal',
});

export const copy = style({
  display: 'block',
  selectors: {
    '&:last-child': { color: palette.flag },
  },
});

export const countTile = style({
  display: 'grid',
  placeItems: 'center',
  background: palette.tick,
  color: palette.black,
});

export const countValue = style({
  fontSize: '.2em',
  fontWeight: 500,
  letterSpacing: '-0.04em',
});

export const countLabel = style({
  inset: 'auto 0 .7em 0',
  padding: 0,
  textAlign: 'center',
});

export const slowValue = style({
  position: 'absolute',
  right: '.42em',
  bottom: '.2em',
  fontSize: '.3em',
  fontWeight: 500,
  color: palette.flag,
  letterSpacing: '-0.04em',
});

const crawl = keyframes({
  '0%': { scale: '0 1' },
  '15%': { scale: '.3 1' },
  '70%': { scale: '.42 1' },
  '92%, 100%': { scale: '1 1' },
});

export const slowBar = style({
  position: 'absolute',
  left: 0,
  bottom: 0,
  height: '.05em',
  width: '100%',
  background: palette.flag,
  transformOrigin: 'left',
  animation: `${crawl} 7s linear infinite`,
});
