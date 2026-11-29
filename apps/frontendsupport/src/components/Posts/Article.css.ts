import { vars } from '@cutting/component-library';
import { globalStyle, style } from '@vanilla-extract/css';

import { gutter } from '~/design/layout';
import { mobile } from '~/design/media';
import { ease } from '~/design/motion.css';
import { textSize } from '~/design/textSize';

export const progress = style({
  position: 'fixed',
  zIndex: 60,
  top: 0,
  left: 0,
  height: '4px',
  width: '100%',
  background: vars.foregroundColor.promote,
  transform: 'scaleX(0)',
  transformOrigin: 'left',
});

export const head = style({
  padding: `12vw ${gutter} 4vw`,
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
  fontSize: vars.fluidSize.xxlarge,
  lineHeight: 0.96,
  letterSpacing: '-0.045em',
  marginTop: '3vw',
  maxWidth: '15em',
  textWrap: 'balance',
});

export const meta = style([
  textSize('small'),
  {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '12px 28px',
    marginTop: '3vw',
    paddingTop: '1.6vw',
    borderTop: `1px solid ${vars.borderColor.standard}`,
    fontWeight: 400,
  },
]);

export const emphasis = style([
  textSize('large'),
  {
    fontFamily: vars.fontFamily.serif,
    fontStyle: 'italic',
  },
]);

export const image = style({
  margin: `0 ${gutter} 5vw`,
  aspectRatio: '16 / 7',
  background: vars.backgroundColor.inverse,
  borderRadius: '22px',
  overflow: 'hidden',
});

globalStyle(`${image} img`, {
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

export const offer = style({
  padding: `0 ${gutter} 7vw`,
  fontSize: vars.fluidSize.small,
  fontWeight: 300,
  lineHeight: 1.15,
  letterSpacing: '-0.03em',
  textAlign: 'center',
  textWrap: 'balance',
});

export const offerLink = style({
  borderBottom: '.045em solid currentColor',
  selectors: {
    '&:hover, &:focus-visible': { color: vars.foregroundColor.promote },
  },
});

export const next = style({
  display: 'block',
  background: vars.backgroundColor.inverse,
  color: vars.foregroundColor.inverse,
  padding: `6vw ${gutter} 7vw`,
});

export const nextTitle = style({
  display: 'block',
  fontWeight: 300,
  fontSize: vars.fluidSize.xlarge,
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
      color: vars.foregroundColor.promote,
    },
  },
});
