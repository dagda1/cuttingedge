import { globalStyle, style } from '@vanilla-extract/css';

import { colors, font, mobile, palette } from '~/design/tokens.css';

export const prose = style({
  padding: '2vw 2.6vw 9vw',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 44em) minmax(0, 1fr)',
  fontSize: '20px',
  lineHeight: 1.6,
  fontWeight: 400,
  '@media': {
    [mobile]: {
      fontSize: '18px',
      gridTemplateColumns: '0 minmax(0, 1fr) 0',
    },
  },
});

globalStyle(`${prose} > *`, {
  gridColumn: 2,
});

globalStyle(`${prose} p`, {
  marginBottom: '1.25em',
});

globalStyle(`${prose} > p:first-child`, {
  fontSize: '1.4em',
  lineHeight: 1.35,
  letterSpacing: '-0.02em',
  fontWeight: 300,
});

globalStyle(`${prose} h2`, {
  fontFamily: font.serif,
  fontStyle: 'italic',
  fontWeight: 400,
  fontSize: 'clamp(36px, 4.4vw, 68px)',
  lineHeight: 1,
  letterSpacing: '-0.02em',
  margin: '1.3em 0 .5em',
  gridColumn: '1 / -1',
  paddingTop: '.5em',
  borderTop: `1px solid ${colors.line}`,
});

globalStyle(`${prose} h3, ${prose} h4`, {
  fontWeight: 500,
  fontSize: '15px',
  letterSpacing: '.14em',
  textTransform: 'uppercase',
  margin: '2.2em 0 .9em',
});

globalStyle(`${prose} a`, {
  textDecoration: 'underline',
  textDecorationThickness: '1px',
  textUnderlineOffset: '3px',
  transition: 'color .2s',
});

globalStyle(`${prose} a:hover`, {
  color: palette.flag,
});

globalStyle(`${prose} :is(h2, h3, h4) a`, {
  textDecoration: 'none',
});

globalStyle(`${prose} strong`, {
  fontWeight: 500,
});

globalStyle(`${prose} code`, {
  fontFamily: font.mono,
  fontSize: '.84em',
  background: 'color-mix(in srgb, currentColor 10%, transparent)',
  padding: '.12em .4em',
  borderRadius: '6px',
});

globalStyle(`${prose} :not(pre) > code, ${prose} :not(pre) > code *`, {
  color: 'inherit',
});

globalStyle(`${prose} blockquote`, {
  fontFamily: font.serif,
  fontStyle: 'italic',
  fontSize: 'clamp(28px, 3vw, 44px)',
  lineHeight: 1.1,
  margin: '.8em 0 .5em',
  paddingLeft: '1em',
  textIndent: '-1em',
});

globalStyle(`${prose} blockquote::before`, {
  content: '"* "',
  fontFamily: font.sans,
  fontStyle: 'normal',
});

globalStyle(`${prose} blockquote p`, {
  display: 'inline',
});

globalStyle(`${prose} pre`, {
  background: palette.panel,
  color: palette.white,
  borderRadius: '22px',
  padding: '26px 28px 28px',
  margin: '.4em 0 1.6em',
  overflowX: 'auto',
  fontFamily: font.mono,
  fontSize: '14.5px',
  lineHeight: 1.85,
});

globalStyle(`${prose} pre code`, {
  background: 'none',
  padding: 0,
  fontSize: 'inherit',
});

globalStyle(`${prose} ul, ${prose} ol`, {
  margin: '0 0 1.25em 1.2em',
});

globalStyle(`${prose} li`, {
  marginBottom: '.4em',
});

globalStyle(`${prose} img`, {
  maxWidth: '100%',
  borderRadius: '22px',
});

globalStyle(`${prose} table`, {
  width: '100%',
  marginBottom: '1.25em',
  borderCollapse: 'collapse',
});

globalStyle(`${prose} th, ${prose} td`, {
  padding: '.75em 1em',
  textAlign: 'left',
  borderBottom: `1px solid ${colors.line}`,
});

globalStyle(`${prose} th`, {
  fontWeight: 500,
});
