import { createVar, fallbackVar, keyframes, style } from '@vanilla-extract/css';

import { colors, ease, font, mobile, palette } from '~/design/tokens.css';

import { vh } from '../Home.css';

export const diameter = createVar();
export const heat = createVar();

const size = fallbackVar(diameter, '180px');
const warmth = fallbackVar(heat, '0');
const monoSize = 'clamp(11px, 1.02vw, 15px)';

export const pin = style({
  height: `calc(${vh} * 1.9)`,
  position: 'relative',
});

export const stage = style({
  height: vh,
  position: 'sticky',
  top: 0,
  overflow: 'hidden',
  background: colors.ground,
  color: colors.ink,
});

export const boomed = style({
  background: palette.black,
  color: palette.white,
});

const hiddenWhenBoomed = {
  [`${boomed} &`]: { visibility: 'hidden' },
} as const;

export const feed = style({
  position: 'absolute',
  left: '2.6vw',
  top: '50%',
  translate: '0 -50%',
  width: '26vw',
  height: '17.5em',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  overflow: 'hidden',
  fontFamily: font.mono,
  fontSize: monoSize,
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
  color: palette.pass,
  fontWeight: 500,
});

export const added = style({
  marginLeft: 'auto',
});

export const tally = style({
  position: 'absolute',
  right: '2.6vw',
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
  fontSize: '6.4vw',
  lineHeight: 1,
  letterSpacing: '-0.05em',
  fontVariantNumeric: 'tabular-nums',
  margin: '.06em 0 .12em',
  '@media': {
    [mobile]: { fontSize: '13vw' },
  },
});

export const tallyChecks = style({
  fontFamily: font.mono,
  fontSize: monoSize,
  lineHeight: 1.7,
  color: palette.pass,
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
  background: `radial-gradient(circle at 50% 52%, #ffb08a 0, ${palette.flag} calc(${warmth} * 30%), #000 calc(${warmth} * 74% + 1%))`,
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
  stroke: '#000',
  strokeWidth: 5,
  strokeLinecap: 'round',
});

export const fuseBase = style({
  fill: '#000',
});

const flicker = keyframes({
  '50%': { scale: '1.7', fill: '#ffd23f' },
});

export const spark = style({
  fill: palette.flag,
  animation: `${flicker} .12s steps(2) infinite`,
  transformBox: 'fill-box',
  transformOrigin: 'center',
});
