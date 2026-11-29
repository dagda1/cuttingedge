import { vars } from '@cutting/component-library';

export function Fallback(): JSX.Element {
  return (
    <div
      style={{
        background: vars.backgroundColor.body,
        color: vars.foregroundColor.neutral,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        height: '100%',
      }}
    >
      loading....
    </div>
  );
}
