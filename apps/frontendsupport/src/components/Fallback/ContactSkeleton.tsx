import { vars } from '@cutting/component-library';
import Skeleton from 'react-loading-skeleton';

export function ContactSkeleton(): JSX.Element {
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
        padding: '8rem 2rem 2rem',
        overflow: 'auto',
        zIndex: 9999,
      }}
    >
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <Skeleton
          baseColor={vars.borderColor.standard}
          highlightColor={vars.backgroundColor.body}
          height={50}
          style={{ marginBottom: '1rem' }}
        />
        <Skeleton
          baseColor={vars.borderColor.standard}
          highlightColor={vars.backgroundColor.body}
          height={30}
          style={{ marginBottom: '3rem' }}
        />
        <Skeleton
          baseColor={vars.borderColor.standard}
          highlightColor={vars.backgroundColor.body}
          height={50}
          count={4}
          style={{ marginBottom: '1.5rem' }}
        />
        <Skeleton
          baseColor={vars.borderColor.standard}
          highlightColor={vars.backgroundColor.body}
          height={50}
          width={150}
          borderRadius={8}
        />
      </div>
    </div>
  );
}
