import { createGlobalTheme, globalStyle, keyframes, style } from '@vanilla-extract/css';

export const colors = createGlobalTheme(':root', {
  ground: '#e3e3e1',
  ink: '#161616',
  grey: '#6d6d6a',
  line: '#c9c9c5',
});

globalStyle('[data-theme="dark"]', {
  vars: {
    [colors.ground]: '#111110',
    [colors.ink]: '#f5f5f3',
    [colors.grey]: '#8d8d89',
    [colors.line]: '#2b2b2b',
  },
});

export const palette = {
  black: '#000',
  white: '#f5f5f3',
  tick: '#2fd47e',
  flag: '#ff5a1f',
  pass: '#0f9a52',
  rule: '#2b2b2b',
  muted: '#a9a9a5',
  faint: '#8d8d89',
  panel: '#121211',
};

export const font = {
  serif: '"Instrument Serif", "Times New Roman", serif',
  sans: '"Inter Tight", "Helvetica Neue", Arial, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, Menlo, monospace',
};

export const ease = 'cubic-bezier(.2, .8, .2, 1)';

export const mobile = '(max-width: 760px)';

export const reducedMotion = '(prefers-reduced-motion: reduce)';

export const nudge = keyframes({
  '0%, 100%': { translate: '0 0' },
  '50%': { translate: '0 .08em' },
});

export const it = style({
  fontFamily: font.serif,
  fontStyle: 'italic',
  fontWeight: 400,
  fontSize: '1.1em',
  letterSpacing: '-0.02em',
  wordSpacing: '.16em',
});

export const label = style({
  fontSize: '14px',
  fontWeight: 500,
  letterSpacing: '.14em',
  textTransform: 'uppercase',
});
