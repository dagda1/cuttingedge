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

export const toggle = style([
  chrome,
  {
    bottom: '30px',
    left: '30px',
    width: '46px',
    height: '26px',
    padding: 0,
    border: '1.5px solid #fff',
    borderRadius: '99px',
    background: 'none',
    cursor: 'pointer',
  },
]);

export const knob = style({
  position: 'absolute',
  top: '4px',
  left: '5px',
  width: '15px',
  height: '15px',
  borderRadius: '50%',
  background: '#fff',
  transition: `transform .4s ${ease}`,
  selectors: {
    '[data-theme="dark"] &': {
      transform: 'translateX(18px)',
    },
  },
  '@media': {
    [reducedMotion]: { transition: 'none' },
  },
});
