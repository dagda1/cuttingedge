import { vars } from '@cutting/component-library';
import Skeleton from 'react-loading-skeleton';

export function EmailConfirmationSkeleton(): JSX.Element {
  return (
    <div
      style={{
        background: vars.backgroundColor.body,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        height: '100%',
        padding: '6rem 2rem',
        overflow: 'auto',
        zIndex: 9999,
      }}
    >
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <Skeleton
          baseColor={vars.borderColor.standard}
          highlightColor={vars.backgroundColor.body}
          height={50}
          style={{ marginBottom: '2rem' }}
        />
        <Skeleton
          baseColor={vars.borderColor.standard}
          highlightColor={vars.backgroundColor.body}
          height={20}
          count={3}
          style={{ marginBottom: '1rem' }}
        />
      </div>
    </div>
  );
}
