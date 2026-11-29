import { vars } from '@cutting/component-library';
import { globalStyle, style } from '@vanilla-extract/css';

import { gutter } from '~/design/layout';
import { mobile } from '~/design/media';
import { textSize } from '~/design/textSize';

export const prose = style([
  textSize('large'),
  {
    padding: `2vw ${gutter} 9vw`,
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 36em) minmax(0, 1fr)',
    lineHeight: 1.6,
    fontWeight: 400,
    '@media': {
      [mobile]: {
        gridTemplateColumns: '0 minmax(0, 1fr) 0',
      },
    },
  },
]);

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
  fontFamily: vars.fontFamily.serif,
  fontStyle: 'italic',
  fontWeight: 400,
  fontSize: vars.fluidSize.large,
  lineHeight: 1,
  letterSpacing: '-0.02em',
  margin: '1.3em 0 .5em',
  gridColumn: '1 / -1',
  paddingTop: '.5em',
  borderTop: `1px solid ${vars.borderColor.standard}`,
});

globalStyle(`${prose} h3, ${prose} h4`, {
  fontWeight: 500,
  ...textSize('small'),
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
  color: vars.foregroundColor.promote,
});

globalStyle(`${prose} :is(h2, h3, h4) a`, {
  textDecoration: 'none',
});

globalStyle(`${prose} strong`, {
  fontWeight: 500,
});

globalStyle(`${prose} code`, {
  fontFamily: vars.fontFamily.mono,
  fontSize: '.84em',
  background: 'color-mix(in srgb, currentColor 10%, transparent)',
  padding: '.12em .4em',
  borderRadius: '6px',
});

globalStyle(`${prose} :not(pre) > code, ${prose} :not(pre) > code *`, {
  color: 'inherit',
});

globalStyle(`${prose} blockquote`, {
  fontFamily: vars.fontFamily.serif,
  fontStyle: 'italic',
  fontSize: vars.fluidSize.small,
  lineHeight: 1.1,
  margin: '.8em 0 .5em',
  paddingLeft: '1em',
  textIndent: '-1em',
});

globalStyle(`${prose} blockquote::before`, {
  content: '"* "',
  fontFamily: vars.fontFamily.text,
  fontStyle: 'normal',
});

globalStyle(`${prose} blockquote p`, {
  display: 'inline',
});

globalStyle(`${prose} pre`, {
  background: vars.backgroundColor.panel,
  color: vars.foregroundColor.inverse,
  borderRadius: '22px',
  padding: '26px 28px 28px',
  margin: '.4em 0 1.6em',
  overflowX: 'auto',
  fontFamily: vars.fontFamily.mono,
  ...textSize('small'),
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
  borderBottom: `1px solid ${vars.borderColor.standard}`,
});

globalStyle(`${prose} th`, {
  fontWeight: 500,
});
