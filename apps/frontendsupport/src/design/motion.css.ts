import { keyframes } from '@vanilla-extract/css';

export const ease = 'cubic-bezier(.2, .8, .2, 1)';

export const nudge = keyframes({
  '0%, 100%': { translate: '0 0' },
  '50%': { translate: '0 .08em' },
});
