import { vars } from '@cutting/component-library';
import { style } from '@vanilla-extract/css';

import { mobile, reducedMotion } from './media';
import { ease } from './motion.css';
import { headingSize, textSize } from './textSize';

const chrome = style([
  headingSize('3'),
  {
    position: 'fixed',
    zIndex: 50,
    mixBlendMode: 'difference',
    color: '#fff',
    fontFamily: vars.fontFamily.text,
    lineHeight: 1,
    WebkitFontSmoothing: 'antialiased',
  },
]);

export const mark = style([
  chrome,
  {
    top: '34px',
    left: '34px',
    textDecoration: 'none',
  },
]);

export const letter = style({
  display: 'block',
  fontWeight: 300,
  selectors: {
    '& + &': {
      marginLeft: '54px',
      marginTop: '4px',
    },
  },
});

export const links = style([
  textSize('small'),
  chrome,
  {
    top: '40px',
    right: '40px',
    fontWeight: 400,
    display: 'flex',
    alignItems: 'center',
    gap: '28px',
    '@media': {
      [mobile]: { display: 'none' },
    },
  },
]);

export const link = style({
  position: 'relative',
  paddingBottom: '3px',
  color: 'inherit',
  textDecoration: 'none',
  '::after': {
    content: '""',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '1px',
    background: 'currentColor',
    transform: 'scaleX(0)',
    transformOrigin: 'right',
    transition: `transform .4s ${ease}`,
  },
  selectors: {
    '&:hover::after': {
      transform: 'scaleX(1)',
      transformOrigin: 'left',
    },
  },
  '@media': {
    [reducedMotion]: {
      '::after': { transition: 'none' },
    },
  },
});

export const here = style({
  '::after': {
    transform: 'scaleX(1)',
    transformOrigin: 'left',
  },
});

export const themeButton = style({
  display: 'grid',
  placeItems: 'center',
  width: '44px',
  height: '44px',
  margin: '-14px -12px -14px -8px',
  padding: 0,
  border: 'none',
  background: 'none',
  color: 'inherit',
  cursor: 'pointer',
});

export const themeIcon = style({
  width: '20px',
  height: '20px',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
});
