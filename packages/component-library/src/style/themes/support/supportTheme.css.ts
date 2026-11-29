import { createTheme, globalStyle } from '@vanilla-extract/css';

import { makeTheme } from '~/style/themes/make-theme';
import type { Tokens } from '~/style/themes/tokens';
import { vars } from '~/style/themes/vars.css';

import { darkScheme, lightScheme } from './colors';
import { tokens } from './tokens';

export const supportTheme = createTheme(vars, makeTheme(tokens as Tokens));

globalStyle(`[data-theme="dark"] ${supportTheme}`, {
  vars: {
    [vars.foregroundColor.secondary]: darkScheme.foreground.secondary,
    [vars.foregroundColor.link]: darkScheme.foreground.link,
    [vars.foregroundColor.linkVisited]: darkScheme.foreground.linkVisited,
    [vars.foregroundColor.neutral]: darkScheme.foreground.neutral,
    [vars.foregroundColor.h1]: darkScheme.foreground.h1,
    [vars.foregroundColor.h2]: darkScheme.foreground.h2,
    [vars.foregroundColor.h3]: darkScheme.foreground.h3,
    [vars.foregroundColor.h4]: darkScheme.foreground.h4,
    [vars.foregroundColor.pass]: darkScheme.foreground.pass,
    [vars.backgroundColor.body]: darkScheme.background,
    [vars.borderColor.standard]: darkScheme.border,
    [vars.borderColor.neutralLight]: darkScheme.border,
    [vars.links.color.link]: darkScheme.foreground.link,
  },
});

globalStyle(`html:has(${supportTheme}), body:has(${supportTheme})`, {
  background: lightScheme.background,
});

globalStyle(`html[data-theme="dark"]:has(${supportTheme}), html[data-theme="dark"] body:has(${supportTheme})`, {
  background: darkScheme.background,
});
