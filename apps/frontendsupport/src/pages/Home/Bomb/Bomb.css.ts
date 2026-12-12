import { vars } from '@cutting/component-library';
import { createVar, fallbackVar, keyframes, style } from '@vanilla-extract/css';

import { gutter } from '~/design/layout';
import { mobile } from '~/design/media';
import { ease } from '~/design/motion.css';

import { vh } from '../Home.css';

export const diameter = createVar();
export const heat = createVar();

const size = fallbackVar(diameter, '180px');
const warmth = fallbackVar(heat, '0');

export const pin = style({
  height: `calc(${vh} * 1.9)`,
  position: 'relative',
});

export const stage = style({
  height: vh,
  position: 'sticky',
  top: 0,
  overflow: 'hidden',
  background: vars.backgroundColor.body,
  color: vars.foregroundColor.neutral,
});

export const boomed = style({
  background: vars.backgroundColor.inverse,
  color: vars.foregroundColor.inverse,
});

const hiddenWhenBoomed = {
  [`${boomed} &`]: { visibility: 'hidden' },
} as const;

export const feed = style({
  position: 'absolute',
  left: `${gutter}`,
  top: '50%',
  translate: '0 -50%',
  width: '26vw',
  height: '17.5em',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  overflow: 'hidden',
  fontFamily: vars.fontFamily.mono,
  fontSize: vars.fluidSize.code,
  WebkitMaskImage: 'linear-gradient(transparent, #000 35%)',
  maskImage: 'linear-gradient(transparent, #000 35%)',
  selectors: hiddenWhenBoomed,
  '@media': {
    [mobile]: {
      top: '4%',
      left: '4vw',
      width: '92vw',
      height: '8.5em',
      translate: 'none',
    },
  },
});

export const commit = style({
  flex: 'none',
  display: 'flex',
  gap: '.8em',
  padding: '.7em 0',
  borderBottom: '1px solid color-mix(in srgb, currentColor 18%, transparent)',
  whiteSpace: 'nowrap',
});

const feedIn = keyframes({
  from: { opacity: 0, translate: '0 1.2em' },
});

export const latestCommit = style({
  animation: `${feedIn} .35s ${ease}`,
});

export const passed = style({
  color: vars.foregroundColor.pass,
  fontWeight: 500,
});

export const added = style({
  marginLeft: 'auto',
});

export const tally = style({
  position: 'absolute',
  right: `${gutter}`,
  top: '50%',
  translate: '0 -50%',
  textAlign: 'right',
  selectors: hiddenWhenBoomed,
  '@media': {
    [mobile]: {
      top: 'auto',
      bottom: '9%',
      right: '4vw',
      translate: 'none',
    },
  },
});

export const tallyLabel = style({
  display: 'block',
});

export const tallyValue = style({
  display: 'block',
  fontWeight: 300,
  fontSize: vars.displaySize.medium,
  lineHeight: 1,
  letterSpacing: '-0.05em',
  fontVariantNumeric: 'tabular-nums',
  margin: '.06em 0 .12em',
  '@media': {
    [mobile]: { fontSize: vars.displaySize.hero },
  },
});

export const tallyChecks = style({
  fontFamily: vars.fontFamily.mono,
  fontSize: `calc(${vars.fluidSize.code} * 1.35)`,
  fontWeight: 500,
  lineHeight: 1.5,
  color: vars.foregroundColor.promote,
});

export const bombWrap = style({
  position: 'absolute',
  left: '50%',
  top: '57%',
  width: size,
  height: size,
  margin: `calc(${size} / -2) 0 0 calc(${size} / -2)`,
  willChange: 'transform',
  selectors: hiddenWhenBoomed,
});

export const bomb = style({
  position: 'absolute',
  inset: 0,
  borderRadius: '50%',
  background: `radial-gradient(circle at 50% 52%, #ffb08a 0, ${vars.foregroundColor.promote} calc(${warmth} * 30%), ${vars.foregroundColor.neutral} calc(${warmth} * 74% + 1%))`,
});

export const fuse = style({
  position: 'absolute',
  left: '27%',
  bottom: '93%',
  width: '46%',
  height: '46%',
  overflow: 'visible',
});

export const fusePath = style({
  fill: 'none',
  stroke: vars.foregroundColor.neutral,
  strokeWidth: 5,
  strokeLinecap: 'round',
});

export const fuseBase = style({
  fill: vars.foregroundColor.neutral,
});

const flicker = keyframes({
  '50%': { scale: '1.7', fill: '#ffd23f' },
});

export const spark = style({
  fill: vars.foregroundColor.promote,
  animation: `${flicker} .12s steps(2) infinite`,
  transformBox: 'fill-box',
  transformOrigin: 'center',
});
