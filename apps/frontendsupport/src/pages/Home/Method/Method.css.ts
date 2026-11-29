import { keyframes, style } from '@vanilla-extract/css';

import { ease, font, mobile, palette, reducedMotion } from '~/design/tokens.css';

const slide = keyframes({
  to: { transform: 'translateX(-50%)' },
});

export const marquee = style({
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  borderTop: `1px solid ${palette.rule}`,
  borderBottom: `1px solid ${palette.rule}`,
  padding: '2.2vw 0 2.8vw',
  fontSize: '9vw',
  lineHeight: 1,
  letterSpacing: '-0.04em',
});

export const track = style({
  display: 'inline-block',
  animation: `${slide} 26s linear infinite`,
  selectors: {
    [`${marquee}:hover &`]: { animationPlayState: 'paused' },
  },
});

export const dash = style({
  fontFamily: font.sans,
  fontWeight: 300,
  padding: '0 .28em',
});

export const steps = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  padding: '7vw 2.6vw 12vw',
  gap: '3vw',
  '@media': {
    [mobile]: { gridTemplateColumns: '1fr' },
  },
});

export const stepsIn = style({});

export const step = style({
  opacity: 0,
  transform: 'translateY(40px)',
  transition: `opacity .9s, transform 1.1s ${ease}`,
  selectors: {
    '&:nth-child(2)': { transitionDelay: '.12s' },
    '&:nth-child(3)': { transitionDelay: '.24s' },
    [`${stepsIn} &`]: {
      opacity: 1,
      transform: 'none',
    },
  },
  '@media': {
    [reducedMotion]: {
      opacity: 1,
      transform: 'none',
    },
  },
});

export const stepIndex = style({
  fontSize: '22px',
});

export const stepTitle = style({
  fontWeight: 300,
  fontSize: '4vw',
  letterSpacing: '-0.04em',
  textTransform: 'uppercase',
  lineHeight: 1,
  margin: '.25em 0 .45em',
  '@media': {
    [mobile]: { fontSize: '9vw' },
  },
});

export const stepText = style({
  fontSize: '19px',
  lineHeight: 1.45,
  fontWeight: 400,
  color: palette.muted,
  maxWidth: '22em',
});

export const promise = style({
  color: palette.white,
  fontWeight: 500,
});
