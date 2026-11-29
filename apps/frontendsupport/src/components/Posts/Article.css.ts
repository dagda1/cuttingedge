import { globalStyle, style } from '@vanilla-extract/css';

import { colors, ease, font, mobile, palette } from '~/design/tokens.css';

export const progress = style({
  position: 'fixed',
  zIndex: 60,
  top: 0,
  left: 0,
  height: '4px',
  width: '100%',
  background: palette.flag,
  transform: 'scaleX(0)',
  transformOrigin: 'left',
});

export const head = style({
  padding: '12vw 2.6vw 4vw',
  '@media': {
    [mobile]: { paddingTop: '30vw' },
  },
});

export const back = style({
  borderBottom: '1px solid currentColor',
  paddingBottom: '3px',
});

export const title = style({
  fontWeight: 300,
  fontSize: 'clamp(38px, 6.6vw, 112px)',
  lineHeight: 0.96,
  letterSpacing: '-0.045em',
  marginTop: '3vw',
  maxWidth: '15em',
  textWrap: 'balance',
});

export const meta = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '12px 28px',
  marginTop: '3vw',
  paddingTop: '1.6vw',
  borderTop: `1px solid ${colors.line}`,
  fontSize: '15px',
  fontWeight: 400,
});

export const emphasis = style({
  fontFamily: font.serif,
  fontStyle: 'italic',
  fontSize: '24px',
});

export const image = style({
  margin: '0 2.6vw 5vw',
  aspectRatio: '16 / 7',
  background: palette.black,
  borderRadius: '22px',
  overflow: 'hidden',
});

globalStyle(`${image} img`, {
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

export const next = style({
  display: 'block',
  background: palette.black,
  color: palette.white,
  padding: '6vw 2.6vw 7vw',
});

export const nextTitle = style({
  display: 'block',
  fontWeight: 300,
  fontSize: 'clamp(34px, 6vw, 100px)',
  lineHeight: 0.96,
  letterSpacing: '-0.045em',
  marginTop: '1.4vw',
  maxWidth: '14em',
  textWrap: 'balance',
  transition: `translate .6s ${ease}`,
  selectors: {
    [`${next}:hover &`]: { translate: '1.4vw 0' },
  },
});

export const nextArrow = style({
  display: 'inline-block',
  transition: `rotate .6s ${ease}`,
  selectors: {
    [`${next}:hover &`]: {
      rotate: '45deg',
      color: palette.flag,
    },
  },
});
