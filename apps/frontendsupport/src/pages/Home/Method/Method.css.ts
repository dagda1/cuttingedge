import { vars } from '@cutting/component-library';
import { keyframes, style } from '@vanilla-extract/css';

import { gutter } from '~/design/layout';
import { mobile, reducedMotion } from '~/design/media';
import { ease } from '~/design/motion.css';
import { textSize } from '~/design/textSize';

const slide = keyframes({
  to: { transform: 'translateX(-50%)' },
});

export const marquee = style({
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  borderTop: `1px solid ${vars.borderColor.inverse}`,
  borderBottom: `1px solid ${vars.borderColor.inverse}`,
  padding: '2.2vw 0 2.8vw',
  fontSize: vars.displaySize.xlarge,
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
  fontFamily: vars.fontFamily.text,
  fontWeight: 300,
  padding: '0 .28em',
});

export const steps = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  padding: `7vw ${gutter} 9vw`,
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

export const stepIndex = style([textSize('large'), {}]);

export const stepTitle = style({
  fontWeight: 300,
  fontSize: vars.displaySize.small,
  letterSpacing: '-0.04em',
  textTransform: 'uppercase',
  lineHeight: 1,
  margin: '.25em 0 .45em',
  '@media': {
    [mobile]: { fontSize: vars.displaySize.xlarge },
  },
});

export const keyTitle = style({
  color: vars.foregroundColor.positive,
});

export const stepText = style([
  textSize('standard'),
  {
    lineHeight: 1.45,
    fontWeight: 400,
    color: vars.foregroundColor.muted,
    maxWidth: '22em',
  },
]);

export const promise = style({
  color: vars.foregroundColor.inverse,
  fontWeight: 500,
});
