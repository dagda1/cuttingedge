import { vars } from '@cutting/component-library';
import { globalStyle, style } from '@vanilla-extract/css';

import { gutter, phoneDisplay } from '~/design/layout';
import { mobile, reducedMotion } from '~/design/media';
import { ease, nudge } from '~/design/motion.css';
import { loaded } from '~/design/SitePage.css';
import { it } from '~/design/text.css';
import { textSize } from '~/design/textSize';

import { vh } from '../Home.css';
import { tile } from './Tiles.css';

export const hero = style({
  minHeight: vh,
  padding: `4.6vw ${gutter} 3vw`,
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  '@media': {
    [mobile]: {
      padding: '30vw 4vw 7vw',
      justifyContent: 'flex-start',
    },
  },
});

export const title = style({
  alignSelf: 'center',
  maxWidth: '100%',
  fontWeight: 300,
  fontSize: `min(${vars.displaySize.hero}, calc(${vh} * .2))`,
  lineHeight: 0.9,
  letterSpacing: '-0.045em',
  textTransform: 'uppercase',
  '@media': {
    [mobile]: {
      alignSelf: 'stretch',
      flex: 1,
      fontSize: phoneDisplay,
      lineHeight: 0.88,
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gridTemplateRows: 'repeat(4, auto) repeat(2, minmax(24.6vw, 1fr))',
      gap: '0 3vw',
    },
  },
});

export const line = style({
  display: 'flex',
  alignItems: 'center',
  gap: '2.2vw',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  padding: '.04em 0 .02em',
  selectors: {
    '&:nth-child(1)': { paddingLeft: '9.5vw' },
    '&:nth-child(2)': { paddingLeft: '5vw' },
  },
  '@media': {
    [mobile]: { display: 'contents' },
  },
});

globalStyle(`${line} > *`, {
  transform: 'translateY(115%)',
  transition: `transform 1.2s ${ease}`,
  '@media': {
    [mobile]: {
      transform: 'none',
      opacity: 0,
      translate: '0 .25em',
      transition: `opacity .9s, translate 1.1s ${ease}`,
    },
    [reducedMotion]: {
      transform: 'none',
      opacity: 1,
      translate: 'none',
    },
  },
});

globalStyle(`${loaded} ${line} > *`, {
  transform: 'none',
  '@media': {
    [mobile]: {
      opacity: 1,
      translate: 'none',
    },
  },
});

const words = `${line} > span:not(${tile})`;

globalStyle(words, {
  '@media': {
    [mobile]: {
      gridColumn: '1 / -1',
      whiteSpace: 'normal',
    },
  },
});

globalStyle(`${line}:nth-child(1) > span:not(${tile})`, {
  '@media': {
    [mobile]: { paddingLeft: '5vw' },
  },
});

globalStyle(`${line}:nth-child(2) > span:not(${tile})`, {
  '@media': {
    [mobile]: { marginBottom: '2vw' },
  },
});

globalStyle(`${title} ${it}`, {
  '@media': {
    [mobile]: {
      fontSize: '1.7em',
      lineHeight: 0.86,
    },
  },
});

export const last = style({
  '@media': {
    [mobile]: {
      marginBottom: '4vw',
      '::after': {
        content: '"\\00a0↓"',
        display: 'inline-block',
        animation: `${nudge} 2.2s ease-in-out infinite`,
      },
    },
  },
});

globalStyle(`${line}:nth-child(2) > *`, { transitionDelay: '.09s' });
globalStyle(`${line}:nth-child(3) > *`, { transitionDelay: '.18s' });
globalStyle(`${line}:nth-child(4) > *`, { transitionDelay: '.27s' });

export const arrow = style({
  fontWeight: 300,
  display: 'inline-block',
  animation: `${nudge} 2.2s ease-in-out infinite`,
  '@media': {
    [mobile]: { display: 'none' },
  },
});

export const aside = style([
  textSize('small'),
  {
    position: 'absolute',
    right: '4.6vw',
    top: 'calc(50% - 11vw)',
    width: '13.5em',
    lineHeight: 1.3,
    fontWeight: 400,
    textIndent: '-1em',
    paddingLeft: '1em',
    opacity: 0,
    transition: 'opacity 1s .8s',
    selectors: {
      [`${loaded} &`]: { opacity: 1 },
    },
    '@media': {
      [mobile]: {
        position: 'static',
        margin: '6vw 0 0 17vw',
        width: 'auto',
        fontSize: vars.textSize.standard.mobile.fontSize,
      },
      [reducedMotion]: { opacity: 1 },
    },
  },
]);
