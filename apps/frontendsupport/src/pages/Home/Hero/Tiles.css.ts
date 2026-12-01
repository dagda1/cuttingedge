import { vars } from '@cutting/component-library';
import { keyframes, style } from '@vanilla-extract/css';

import { mobile } from '~/design/media';
import { ease } from '~/design/motion.css';

export const tile = style({
  flex: 'none',
  width: '1.42em',
  height: '.82em',
  background: vars.backgroundColor.inverse,
  color: vars.foregroundColor.inverse,
  overflow: 'hidden',
  position: 'relative',
  fontFamily: vars.fontFamily.mono,
  letterSpacing: 0,
  textTransform: 'none',
  transition: `scale .5s ${ease}`,
  selectors: {
    '&:hover': { scale: '1.06' },
  },
  '@media': {
    [mobile]: {
      order: 5,
      fontSize: '30vw',
      width: 'auto',
      height: 'auto',
      maxHeight: '40vw',
      marginTop: '3vw',
    },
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
  bottom: 'auto',
  animation: `${roll} 14s linear infinite`,
});

export const tick = style({
  color: vars.foregroundColor.positive,
  fontStyle: 'normal',
});

export const copy = style({
  display: 'block',
});

export const copyHead = style({
  display: 'block',
  color: vars.foregroundColor.promote,
  fontWeight: 500,
  textTransform: 'uppercase',
  letterSpacing: '.06em',
});

export const countTile = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  paddingBottom: '.16em',
  '@media': {
    [mobile]: { paddingBottom: '.39em' },
  },
});

export const countLabel = style({
  position: 'static',
  padding: '0 0 .2em',
  textAlign: 'center',
  color: vars.foregroundColor.positive,
  '@media': {
    [mobile]: { fontSize: '.095em' },
  },
});

export const countStrip = style({
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: 0,
  fontSize: '.068em',
  fontStyle: 'normal',
  fontWeight: 500,
  lineHeight: 1,
  padding: '.65em 0 .7em',
  textAlign: 'center',
  textTransform: 'uppercase',
  letterSpacing: '.06em',
  background: vars.foregroundColor.promote,
  color: vars.backgroundColor.inverse,
  '@media': {
    [mobile]: {
      fontSize: '.11em',
      lineHeight: 1.2,
      padding: '.55em 1em .6em',
      textWrap: 'balance',
    },
  },
});

export const slowValue = style({
  position: 'absolute',
  right: '.42em',
  bottom: '.2em',
  fontSize: '.3em',
  fontWeight: 500,
  color: vars.foregroundColor.promote,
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
  background: vars.foregroundColor.promote,
  transformOrigin: 'left',
  animation: `${crawl} 7s linear infinite`,
});
