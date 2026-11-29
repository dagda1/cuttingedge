import { globalStyle, style } from '@vanilla-extract/css';

import { vars } from '~/style/themes/vars.css';

export const root = style({
  position: 'relative',
});

globalStyle(`${root} figcaption cite span`, {
  color: vars.foregroundColor.neutral,
});

globalStyle(`${root} blockquote`, {
  borderTop: `1px solid ${vars.borderColor.standard}`,
  borderLeft: '0.5rem solid transparent',
  width: '100%',
  margin: `${vars.space['medium']} 0 ${vars.space['xsmall']} 0`,
  padding: `${vars.space['xsmall']} ${vars.space['xsmall']} ${vars.space['xsmall']} ${vars.space['small']}`,
});

globalStyle(`${root} blockquote::before`, {
  content: '“',
  display: 'block',
  right: vars.space['xsmall'],
  bottom: vars.space['large'],
  height: 0,
  font: 'italic 400%/1 Cochin,Georgia,"Times New Roman", serif',
  color: vars.foregroundColor.neutral,
  marginLeft: '-0.95em',
});

globalStyle(`${root} blockquote:after`, {
  content: '"”"',
  display: 'block',
  position: 'absolute',
  right: vars.space['xsmall'],
  bottom: vars.space['large'],
  height: 0,
  font: 'italic 400%/1 Cochin,Georgia,"Times New Roman", serif',
  color: vars.foregroundColor.neutral,
});
