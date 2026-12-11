import { vars } from '@cutting/component-library';
import { style } from '@vanilla-extract/css';

import { gutter } from '~/design/layout';
import { mobile, reducedMotion } from '~/design/media';
import { ease } from '~/design/motion.css';
import { textSize } from '~/design/textSize';

export const item = style({
  display: 'grid',
  gridTemplateColumns: '1.25fr 1fr',
  gap: '4vw',
  alignItems: 'center',
  padding: `6vw ${gutter}`,
  borderTop: `1px solid ${vars.borderColor.inverse}`,
  '@media': {
    [mobile]: { gridTemplateColumns: '1fr' },
  },
});

export const itemIn = style({});

export const passed = style({});

export const blocked = style({
  paddingBottom: '10vw',
});

export const index = style([
  textSize('large'),
  {
    fontFamily: vars.fontFamily.serif,
    fontStyle: 'italic',
    display: 'block',
    marginBottom: '.6em',
  },
]);

export const title = style({
  fontWeight: 300,
  fontSize: vars.displaySize.large,
  lineHeight: 0.92,
  letterSpacing: '-0.045em',
  textTransform: 'uppercase',
  display: 'inline-block',
  position: 'relative',
  paddingBottom: '.1em',
  transition: `translate .6s ${ease}`,
  '::after': {
    content: '""',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '3px',
    background: 'currentColor',
    transform: 'scaleX(0)',
    transformOrigin: 'left',
    transition: `transform 1.1s ${ease} .15s`,
  },
  selectors: {
    [`${itemIn} &::after`]: { transform: 'scaleX(1)' },
    [`${item}:hover &`]: { translate: '1.4vw 0' },
  },
  '@media': {
    [mobile]: { fontSize: vars.displaySize.xxxlarge },
  },
});

export const summary = style([
  textSize('standard'),
  {
    marginTop: '1.6em',
    lineHeight: 1.45,
    fontWeight: 400,
    color: vars.foregroundColor.muted,
    maxWidth: '30em',
  },
]);

export const code = style({
  background: vars.backgroundColor.panel,
  borderRadius: '22px',
  padding: '26px 28px 28px',
  fontFamily: vars.fontFamily.mono,
  fontSize: vars.fluidSize.code,
  lineHeight: 1.85,
  opacity: 0,
  transform: 'translateY(40px) rotate(1.5deg)',
  transition: `opacity .9s, transform 1.1s ${ease}`,
  overflowX: 'auto',
  selectors: {
    [`${itemIn} &`]: {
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

export const codeHeader = style({
  display: 'flex',
  justifyContent: 'space-between',
  color: vars.foregroundColor.faint,
  paddingBottom: '14px',
  marginBottom: '14px',
  borderBottom: `1px solid ${vars.borderColor.inverse}`,
});

export const status = style({
  color: vars.foregroundColor.positive,
  fontWeight: 500,
  selectors: {
    [`${blocked} &`]: { color: vars.foregroundColor.promote },
  },
});

export const source = style({
  font: 'inherit',
});

export const note = style({
  color: vars.foregroundColor.promote,
});

export const intro = style({
  padding: `1vw ${gutter} 6vw`,
});

export const lead = style([
  textSize('large'),
  {
    fontWeight: 400,
    lineHeight: 1.25,
    letterSpacing: '-0.02em',
    maxWidth: '26em',
  },
]);

export const leadSub = style([
  textSize('standard'),
  {
    marginTop: '.8em',
    lineHeight: 1.45,
    fontWeight: 400,
    color: vars.foregroundColor.muted,
    maxWidth: '30em',
  },
]);

export const bills = style([
  textSize('standard'),
  {
    listStyle: 'none',
    margin: '2.4em 0 0',
    padding: 0,
    lineHeight: 1.45,
    fontWeight: 400,
    maxWidth: '34em',
  },
]);

export const bill = style({
  padding: '.7em 0',
  borderTop: `1px solid ${vars.borderColor.inverse}`,
  color: vars.foregroundColor.muted,
});

export const billName = style({
  color: vars.foregroundColor.inverse,
  fontWeight: 500,
});
