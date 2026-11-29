import helveticaNeue from '@capsizecss/metrics/helveticaNeue';
import type { DeepPartial } from '@cutting/util';

import type { Tokens } from '~/style/themes/tokens';
import { extractFontMetricsForTheme } from '~/style/util/typography';

import { fixed, light, lightScheme } from './colors';

const colors = {
  primary: fixed.tick,
  secondary: fixed.flag,
};

const sans = '"Inter Tight", "Helvetica Neue", Arial, sans-serif';

const buttonPadding = '14px 22px';

export const tokens: DeepPartial<Tokens> = {
  border: {
    width: {
      standard: 20,
    },
    color: {
      neutralLight: light.line,
      standard: light.line,
      inverse: fixed.rule,
    },
  },
  color: {
    foreground: {
      ...lightScheme.foreground,
      info: '#F5DEB3',
      promote: fixed.flag,
      positive: fixed.tick,
      linkHover: fixed.flag,
      muted: fixed.muted,
      faint: fixed.faint,
      inverse: fixed.white,
      pass: fixed.pass,
    },
    background: {
      body: light.ground,
      secondary: fixed.panel,
      inverse: fixed.black,
      panel: fixed.panel,
    },
  },
  grid: 4,
  typography: {
    fontFamily: {
      heading: sans,
      text: sans,
      serif: '"Instrument Serif", "Times New Roman", serif',
      mono: '"JetBrains Mono", ui-monospace, Menlo, monospace',
    },
    fontMetrics: extractFontMetricsForTheme(helveticaNeue),
    fontWeight: {
      regular: 300,
    },
    heading: {
      weight: {
        weak: 'regular',
        regular: 'medium',
      } as const,
      level: {
        '1': {
          mobile: {
            fontSize: 30,
            lineGap: 10,
          },
          tablet: {
            fontSize: 60,
            lineGap: 15,
          },
        },
        '2': {
          mobile: {
            fontSize: 26,
            lineGap: 14,
          },
          tablet: {
            fontSize: 38,
            lineGap: 15,
          },
        },
        '3': {
          mobile: {
            fontSize: 28,
            lineGap: 12,
          },
          tablet: {
            fontSize: 31,
            lineGap: 15,
          },
        },
        '4': {
          mobile: {
            fontSize: 22,
            lineGap: 13,
          },
          tablet: {
            fontSize: 25,
            lineGap: 13,
          },
        },
      },
    },
    display: {
      xxsmall: '2.3vw',
      xsmall: '3.1vw',
      small: '3.6vw',
      medium: '5.8vw',
      large: '6.5vw',
      xlarge: '8.1vw',
      xxlarge: '9.4vw',
      xxxlarge: '10.3vw',
      hero: '11.6vw',
      giant: '24.3vw',
    },
    fluid: {
      code: 'clamp(10px, 0.95vw, 14px)',
      small: 'clamp(20px, 2.75vw, 41px)',
      medium: 'clamp(23px, 3.15vw, 50px)',
      large: 'clamp(32px, 4vw, 61px)',
      xlarge: 'clamp(31px, 5.4vw, 90px)',
      xxlarge: 'clamp(34px, 5.9vw, 100px)',
    },
    text: {
      large: {
        mobile: { fontSize: 18, lineGap: 9 },
        tablet: { fontSize: 20, lineGap: 13 },
      },
      standard: {
        mobile: { fontSize: 16, lineGap: 11 },
        tablet: { fontSize: 17, lineGap: 11 },
      },
      small: {
        mobile: { fontSize: 13, lineGap: 12 },
        tablet: { fontSize: 14, lineGap: 13 },
      },
      xsmall: {
        mobile: { fontSize: 11, lineGap: 9 },
        tablet: { fontSize: 12, lineGap: 9 },
      },
    },
  },
  buttons: {
    textTransform: 'uppercase',
    fontWeight: 'bold',
    primary: {
      background: colors.primary,
      focusColor: colors.secondary,
      padding: buttonPadding,
    },
    secondary: {
      background: colors.secondary,
      focusColor: colors.primary,
      padding: buttonPadding,
    },
  },
  radios: {
    borderColor: colors.primary,
  },
  links: {
    color: {
      link: light.ink,
      hover: fixed.flag,
    },
    decoration: {
      link: 'none',
    },
  },
};
