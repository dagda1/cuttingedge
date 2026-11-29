import { vars } from '@cutting/component-library';
import { keyframes, style } from '@vanilla-extract/css';

import { gutter, phoneDisplay } from './layout';
import { mobile, reducedMotion } from './media';
import { ease } from './motion.css';

const desktopHidden = {
  display: 'none',
  '@media': {
    [mobile]: { display: 'block' },
  },
};

export const button = style({
  ...desktopHidden,
  position: 'fixed',
  zIndex: 50,
  top: '26px',
  right: '18px',
  width: '44px',
  height: '44px',
  padding: 0,
  border: 'none',
  background: 'none',
  color: '#fff',
  mixBlendMode: 'difference',
  cursor: 'pointer',
});

export const bar = style({
  position: 'absolute',
  left: '7px',
  width: '30px',
  height: '1.5px',
  background: 'currentColor',
  transition: `transform .4s ${ease}, opacity .2s`,
  selectors: {
    '&:nth-child(1)': { top: '14px' },
    '&:nth-child(2)': { top: '21px' },
    '&:nth-child(3)': { top: '28px' },
  },
  '@media': {
    [reducedMotion]: { transition: 'none' },
  },
});

export const open = style({});

export const barOpen = style({
  selectors: {
    '&:nth-child(1)': { transform: 'translateY(7px) rotate(45deg)' },
    '&:nth-child(2)': { opacity: 0 },
    '&:nth-child(3)': { transform: 'translateY(-7px) rotate(-45deg)' },
  },
});

const fadeIn = keyframes({
  from: { opacity: 0 },
});

export const panel = style({
  position: 'fixed',
  zIndex: 49,
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-start',
  padding: `30vw ${gutter} 0`,
  background: vars.backgroundColor.inverse,
  color: vars.foregroundColor.inverse,
  fontFamily: vars.fontFamily.text,
  WebkitFontSmoothing: 'antialiased',
  animation: `${fadeIn} .3s ${ease}`,
  '@media': {
    [reducedMotion]: { animation: 'none' },
  },
});

export const list = style({
  display: 'flex',
  flexDirection: 'column',
  fontWeight: 300,
  fontSize: phoneDisplay,
  lineHeight: 0.98,
  letterSpacing: '-0.045em',
  textTransform: 'uppercase',
});

export const item = style({
  color: 'inherit',
  textDecoration: 'none',
  padding: '.14em 0 .1em',
  borderBottom: `1px solid ${vars.borderColor.inverse}`,
  selectors: {
    '&:nth-child(odd)': {
      fontFamily: vars.fontFamily.serif,
      fontStyle: 'italic',
      fontWeight: 400,
      fontSize: '1.1em',
      letterSpacing: '-0.02em',
    },
  },
});

export const call = style({
  marginTop: '6vw',
  color: 'inherit',
  textDecoration: 'none',
});

export const theme = style({
  marginTop: '6vw',
  marginLeft: '-12px',
});
