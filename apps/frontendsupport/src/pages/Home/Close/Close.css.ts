import { vars } from '@cutting/component-library';
import { style } from '@vanilla-extract/css';

import { gutter } from '~/design/layout';
import { ease } from '~/design/motion.css';
import { textSize } from '~/design/textSize';

export const close = style({
  padding: `6vw ${gutter} 5vw`,
});

export const title = style({
  fontWeight: 300,
  fontSize: vars.displaySize.xxxlarge,
  lineHeight: 0.9,
  letterSpacing: '-0.045em',
  textTransform: 'uppercase',
});

export const titleLine = style({
  display: 'block',
  selectors: {
    '&:nth-child(2)': { paddingLeft: '9vw' },
  },
});

export const go = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '.25em',
  position: 'relative',
  '::after': {
    content: '""',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: '.02em',
    height: '.045em',
    background: 'currentColor',
    transformOrigin: 'left',
    transition: `transform .7s ${ease}`,
  },
  selectors: {
    '&:hover::after': {
      transform: 'scaleX(0)',
      transformOrigin: 'right',
    },
  },
});

export const goArrow = style({
  display: 'inline-block',
  transition: `rotate .6s ${ease}, translate .6s ${ease}`,
  selectors: {
    [`${go}:hover &`]: {
      rotate: '45deg',
      translate: '.06em 0',
    },
  },
});

export const foot = style([
  textSize('standard'),
  {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: '3vw',
    flexWrap: 'wrap',
    marginTop: '6vw',
    fontWeight: 400,
    lineHeight: 1.4,
  },
]);

export const footText = style({
  maxWidth: '24em',
});
