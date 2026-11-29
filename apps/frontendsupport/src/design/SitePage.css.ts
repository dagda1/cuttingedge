import { globalStyle, style } from '@vanilla-extract/css';

import { colors, font, reducedMotion } from './tokens.css';

export const page = style({
  minWidth: 0,
  background: colors.ground,
  color: colors.ink,
  fontFamily: font.sans,
  fontWeight: 300,
  WebkitFontSmoothing: 'antialiased',
  transition: 'background .5s, color .5s',
});

export const loaded = style({});

globalStyle(`:where(${page}) *`, {
  margin: 0,
  padding: 0,
});

globalStyle(`:where(${page}) a`, {
  color: 'inherit',
  textDecoration: 'none',
});

globalStyle(`html:has(${page}), body:has(${page})`, {
  background: `${colors.ground} !important`,
});

globalStyle(`body:has(${page})`, {
  transition: 'background .5s',
});

globalStyle(`#root:has(${page})`, {
  maxWidth: 'none',
  paddingTop: 0,
  paddingBottom: 0,
});

globalStyle(`#root:has(${page}) > div`, {
  padding: 0,
});

globalStyle(`${page} *, ${page} *::before, ${page} *::after`, {
  '@media': {
    [reducedMotion]: {
      animation: 'none !important',
      transition: 'none !important',
    },
  },
});
