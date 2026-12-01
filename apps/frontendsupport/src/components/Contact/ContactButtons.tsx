import { Box, vars } from '@cutting/component-library';
import { lazy, Suspense } from 'react';
import Skeleton from 'react-loading-skeleton';

const ContactForm = lazy(() => import('./ContactForm'));

interface ContactButtonsProps {
  justify?: 'flexStart' | 'center' | 'flexEnd';
}

export function ContactButtons({ justify: justify = 'flexStart' }: ContactButtonsProps): JSX.Element {
  return (
    <Suspense
      fallback={
        <div>
          <Skeleton
            baseColor={vars.borderColor.standard}
            highlightColor={vars.backgroundColor.body}
            height={50}
            count={4}
            style={{ marginBottom: '1.5rem' }}
          />
        </div>
      }
    >
      <Box>
        <ContactForm justify={justify} />
      </Box>
    </Suspense>
  );
}
