import { responsiveStyle, vars } from '@cutting/component-library';
import type { StyleRule } from '@vanilla-extract/css';

interface ResponsiveSize {
  mobile: { fontSize: string };
  tablet: { fontSize: string };
}

const sized = ({ mobile, tablet }: ResponsiveSize): StyleRule =>
  responsiveStyle({
    mobile: { fontSize: mobile.fontSize },
    tablet: { fontSize: tablet.fontSize },
  });

export const textSize = (size: keyof typeof vars.textSize): StyleRule => sized(vars.textSize[size]);

export const headingSize = (level: keyof typeof vars.headingLevel): StyleRule => sized(vars.headingLevel[level]);
