import { style } from '@vanilla-extract/css';

import { ease, font, mobile, palette, reducedMotion } from '~/design/tokens.css';

export const item = style({
  display: 'grid',
  gridTemplateColumns: '1.25fr 1fr',
  gap: '4vw',
  alignItems: 'center',
  padding: '6vw 2.6vw',
  borderTop: `1px solid ${palette.rule}`,
  '@media': {
    [mobile]: { gridTemplateColumns: '1fr' },
  },
});

export const itemIn = style({});

export const index = style({
  fontFamily: font.serif,
  fontStyle: 'italic',
  fontSize: '22px',
  display: 'block',
  marginBottom: '.6em',
});

export const title = style({
  fontWeight: 300,
  fontSize: '7.2vw',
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
    [mobile]: { fontSize: '11vw' },
  },
});

export const text = style({
  marginTop: '1.6em',
  fontSize: '19px',
  lineHeight: 1.45,
  fontWeight: 400,
  color: palette.muted,
  maxWidth: '30em',
});

export const code = style({
  background: palette.panel,
  borderRadius: '22px',
  padding: '26px 28px 28px',
  fontFamily: font.mono,
  fontSize: 'clamp(12px, 1.05vw, 15px)',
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
  color: palette.faint,
  paddingBottom: '14px',
  marginBottom: '14px',
  borderBottom: `1px solid ${palette.rule}`,
});

export const status = style({
  color: palette.tick,
  fontWeight: 500,
});

export const source = style({
  font: 'inherit',
});

export const note = style({
  color: palette.flag,
});
