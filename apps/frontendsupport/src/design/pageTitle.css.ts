import { vars } from '@cutting/component-library';
import { globalStyle, style } from '@vanilla-extract/css';

import { textSize } from './textSize';

export const title = style({
  fontWeight: 300,
  fontSize: vars.displaySize.xxxlarge,
  lineHeight: 0.9,
  letterSpacing: '-0.045em',
  textTransform: 'uppercase',
  textAlign: 'center',
});

export const titleLine = style({
  display: 'block',
});

export const centered = style({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
});

globalStyle(`${centered} ${title}`, {
  fontSize: `min(${vars.displaySize.xxxlarge}, 22svh)`,
});

export const body = style({
  maxWidth: '46em',
  margin: '6vw auto 0',
});

globalStyle(`${body} img`, {
  display: 'block',
  margin: '0 auto',
});

export const actions = style({
  marginTop: '6vw',
});

const button = `${actions} button`;

globalStyle(`${actions} > div > div`, {
  flexWrap: 'wrap',
  alignItems: 'baseline',
  gap: '3vw',
});

globalStyle(button, {
  width: 'auto',
  padding: '0 0 .25em',
  border: 'none',
  borderBottom: '.045em solid currentColor',
  borderRadius: 0,
  boxShadow: 'none',
  background: 'none',
  color: 'inherit',
  fontFamily: 'inherit',
  fontWeight: 300,
  fontSize: vars.fluidSize.small,
  lineHeight: 1.1,
  letterSpacing: '-0.03em',
  textTransform: 'uppercase',
});

globalStyle(`${button} span`, {
  color: 'inherit',
  fontFamily: 'inherit',
  fontWeight: 'inherit',
  fontSize: 'inherit',
  lineHeight: 'inherit',
  letterSpacing: 'inherit',
});

globalStyle(`${button}:hover, ${button}:focus`, {
  background: 'none',
  color: vars.foregroundColor.promote,
});

globalStyle(`${button}:focus-visible`, {
  outline: `2px solid ${vars.foregroundColor.promote}`,
  outlineOffset: '.2em',
});

export const foot = style([
  textSize('standard'),
  {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1vw',
    marginTop: '6vw',
    textAlign: 'center',
    fontWeight: 400,
    lineHeight: 1.4,
  },
]);

export const textLink = style({
  borderBottom: '1px solid currentColor',
  selectors: {
    '&:hover, &:focus-visible': { color: vars.foregroundColor.promote },
  },
});

export const footText = style({
  maxWidth: '24em',
});

globalStyle(`${centered} ${actions}, ${centered} ${foot}`, {
  marginTop: 'min(6vw, 5svh)',
});
