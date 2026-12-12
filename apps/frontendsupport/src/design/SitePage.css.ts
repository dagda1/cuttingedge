import { vars } from '@cutting/component-library';
import { globalStyle, style } from '@vanilla-extract/css';

import { gutter } from './layout';
import { mobile, reducedMotion } from './media';

export const page = style({
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
  minHeight: '100svh',
  background: vars.backgroundColor.body,
  color: vars.foregroundColor.neutral,
  fontFamily: vars.fontFamily.text,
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

export const content = style({
  padding: `12vw ${gutter} 6vw`,
  '@media': {
    [mobile]: { paddingTop: '30vw' },
  },
});

export const fill = style({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  padding: `96px ${gutter} 2svh`,
});
