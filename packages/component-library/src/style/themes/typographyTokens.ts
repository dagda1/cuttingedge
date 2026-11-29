import arialMetfics from '@capsizecss/metrics/arial';

import { extractFontMetricsForTheme } from '../util/typography';

export const fontWeight = {
  regular: 400,
  medium: 500,
  strong: 700,
};

export const typography = {
  fontFamily: {
    heading: 'arial,sans-serif',
    text: 'arial,sans-serif',
    serif: 'georgia,serif',
    mono: 'monospace',
  },
  fontMetrics: extractFontMetricsForTheme(arialMetfics),
  webFont: null as { heading: string; text: string } | null,
  fontWeight: {
    ...fontWeight,
  },
  heading: {
    weight: {
      weak: 'regular',
      regular: 'medium',
    } as const,
    level: {
      '1': {
        mobile: {
          fontSize: 28,
          lineGap: 11,
        },
        tablet: {
          fontSize: 36,
          lineGap: 14,
        },
      },
      '2': {
        mobile: {
          fontSize: 24,
          lineGap: 11,
        },
        tablet: {
          fontSize: 30,
          lineGap: 13,
        },
      },
      '3': {
        mobile: {
          fontSize: 22,
          lineGap: 10,
        },
        tablet: {
          fontSize: 24,
          lineGap: 11,
        },
      },
      '4': {
        mobile: {
          fontSize: 20,
          lineGap: 9,
        },
        tablet: {
          fontSize: 20,
          lineGap: 9,
        },
      },
    },
  },
  display: {
    xxsmall: '2.6vw',
    xsmall: '3.4vw',
    small: '4vw',
    medium: '6.4vw',
    large: '7.2vw',
    xlarge: '9vw',
    xxlarge: '10.4vw',
    xxxlarge: '11.4vw',
    hero: '12.9vw',
    giant: '27vw',
  },
  fluid: {
    code: 'clamp(11px, 1.05vw, 15px)',
    small: 'clamp(22px, 3.05vw, 46px)',
    medium: 'clamp(26px, 3.5vw, 56px)',
    large: 'clamp(36px, 4.4vw, 68px)',
    xlarge: 'clamp(34px, 6vw, 100px)',
    xxlarge: 'clamp(38px, 6.6vw, 112px)',
  },
  text: {
    large: {
      mobile: {
        fontSize: 19,
        lineGap: 13,
      },
      tablet: {
        fontSize: 22,
        lineGap: 13,
      },
    },
    standard: {
      mobile: {
        fontSize: 16,
        lineGap: 10,
      },
      tablet: {
        fontSize: 19,
        lineGap: 13,
      },
    },
    small: {
      mobile: {
        fontSize: 14,
        lineGap: 10,
      },
      tablet: {
        fontSize: 17,
        lineGap: 10,
      },
    },
    xsmall: {
      mobile: {
        fontSize: 12,
        lineGap: 9,
      },
      tablet: {
        fontSize: 15,
        lineGap: 9,
      },
    },
  },
};
