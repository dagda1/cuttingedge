import { vars } from '@cutting/component-library';
import Skeleton from 'react-loading-skeleton';

export function TestimonialsSkeleton(): JSX.Element {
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
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <Skeleton
          baseColor={vars.borderColor.standard}
          highlightColor={vars.backgroundColor.body}
          height={50}
          style={{ marginBottom: '3rem' }}
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          {[1, 2, 3].map((i) => (
            <div key={i}>
              <Skeleton
                baseColor={vars.borderColor.standard}
                highlightColor={vars.backgroundColor.body}
                height={200}
                borderRadius={8}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
