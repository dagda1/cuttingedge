import { vars } from '@cutting/component-library';
import { style } from '@vanilla-extract/css';

import { gutter } from '~/design/layout';
import { mobile, reducedMotion } from '~/design/media';
import { ease } from '~/design/motion.css';
import { loaded } from '~/design/SitePage.css';
import { textSize } from '~/design/textSize';

export const head = style({
  padding: `11vw ${gutter} 5vw`,
  fontWeight: 300,
  fontSize: vars.displaySize.xxxlarge,
  lineHeight: 0.9,
  letterSpacing: '-0.045em',
  textTransform: 'uppercase',
  '@media': {
    [mobile]: {
      paddingTop: '30vw',
      fontSize: vars.displaySize.hero,
    },
  },
});

export const headLine = style({
  display: 'block',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  padding: '.03em 0',
  selectors: {
    '&:nth-child(2)': { paddingLeft: '7vw' },
  },
});

export const headText = style({
  display: 'inline-block',
  transform: 'translateY(112%)',
  transition: `transform 1.1s ${ease}`,
  selectors: {
    [`${headLine}:nth-child(2) > &`]: { transitionDelay: '.1s' },
    [`${loaded} &`]: { transform: 'none' },
  },
  '@media': {
    [reducedMotion]: { transform: 'none' },
  },
});

export const count = style({
  padding: `0 ${gutter} 1.6vw`,
  display: 'flex',
  justifyContent: 'space-between',
});

export const row = style({
  display: 'grid',
  gridTemplateColumns: '9vw 1fr 22vw 5vw',
  gap: '2vw',
  alignItems: 'baseline',
  padding: `3.2vw ${gutter} 3.4vw`,
  borderTop: `1px solid ${vars.borderColor.standard}`,
  position: 'relative',
  isolation: 'isolate',
  cursor: 'pointer',
  opacity: 0,
  transform: 'translateY(40px)',
  transition: `opacity .9s, transform 1.1s ${ease}, color .35s`,
  '::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background: vars.backgroundColor.inverse,
    transform: 'scaleY(0)',
    transformOrigin: 'bottom',
    transition: `transform .5s ${ease}`,
    zIndex: -1,
  },
  selectors: {
    '&:last-child': { borderBottom: `1px solid ${vars.borderColor.standard}` },
    '&:hover': { color: vars.foregroundColor.inverse },
    '&:hover::before': { transform: 'scaleY(1)' },
  },
  '@media': {
    [mobile]: {
      gridTemplateColumns: '1fr',
      gap: '12px',
      padding: '7vw 4vw',
    },
    [reducedMotion]: {
      opacity: 1,
      transform: 'none',
    },
  },
});

export const rowIn = style({
  opacity: 1,
  transform: 'none',
});

export const index = style([
  textSize('large'),
  {
    fontFamily: vars.fontFamily.serif,
    fontStyle: 'italic',
  },
]);

export const title = style({
  fontWeight: 300,
  fontSize: vars.fluidSize.medium,
  lineHeight: 1.02,
  letterSpacing: '-0.035em',
  textWrap: 'balance',
  transition: `translate .6s ${ease}`,
  selectors: {
    [`${row}:hover &`]: { translate: '1.2vw 0' },
  },
});

export const description = style([
  textSize('standard'),
  {
    marginTop: '.9em',
    lineHeight: 1.4,
    fontWeight: 400,
    color: vars.foregroundColor.secondary,
    maxWidth: '34em',
    selectors: {
      [`${row}:hover &`]: { color: vars.foregroundColor.muted },
    },
  },
]);

export const meta = style([
  textSize('small'),
  {
    fontWeight: 400,
    lineHeight: 1.5,
  },
]);

export const date = style([
  textSize('large'),
  {
    fontFamily: vars.fontFamily.serif,
    fontStyle: 'italic',
    display: 'block',
    marginBottom: '.3em',
  },
]);

export const tags = style([
  textSize('xsmall'),
  {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    fontFamily: vars.fontFamily.mono,
  },
]);

export const tag = style({
  border: '1px solid currentColor',
  borderRadius: '99px',
  padding: '3px 10px 4px',
});

export const go = style({
  fontSize: vars.displaySize.xsmall,
  lineHeight: 1,
  justifySelf: 'end',
  transition: `rotate .6s ${ease}, translate .6s ${ease}`,
  selectors: {
    [`${row}:hover &`]: {
      rotate: '45deg',
      color: vars.foregroundColor.promote,
    },
  },
  '@media': {
    [mobile]: { display: 'none' },
  },
});
