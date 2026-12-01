import { useInterval } from '@cutting/hooks';
import cs from 'classnames';
import { useState } from 'react';

import { usePrefersReducedMotion } from '~/design/usePrefersReducedMotion';

import { formatNumber } from '../viewport';
import * as styles from './Tiles.css';
import { useCountUp } from './useCountUp';

const checks = ['lint passed', 'typecheck passed', '4,312 tests passed', 'build passed', 'deploy live'];

const rollingChecks = [...checks, ...checks, ...checks, ...checks].map((check, index) => ({ check, id: index }));

const paths = [
  'src/utils/debounce.ts',
  'src/lib/debounce.ts',
  'src/hooks/debounce.ts',
  'src/features/cart/debounce.ts',
];

const cycleLength = 6;

const firstShown = 2;

const countUp = { delay: 700, duration: 2600 };

export function TicksTile(): JSX.Element {
  return (
    <span className={styles.tile} aria-hidden="true">
      <small className={cs(styles.tileText, styles.rolling)}>
        {rollingChecks.map(({ check, id }) => (
          <span key={id}>
            <em className={styles.tick}>✓</em> {check}
            {'\n'}
          </span>
        ))}
      </small>
    </span>
  );
}

export function DuplicatesTile(): JSX.Element {
  const still = usePrefersReducedMotion();
  const [step, setStep] = useState(0);

  useInterval(() => setStep((current) => (current + 1) % cycleLength), still ? null : 800);

  const shown = still ? paths.length : Math.min(step + firstShown, paths.length);

  return (
    <span className={styles.tile} aria-hidden="true">
      <small className={styles.tileText}>
        <b className={styles.copyHead}>duplicated ×{shown}</b>
        {paths.slice(0, shown).map((path) => (
          <span key={path} className={styles.copy}>
            {path}
          </span>
        ))}
      </small>
    </span>
  );
}

export function CountTile(): JSX.Element {
  const count = useCountUp(4312, countUp);

  return (
    <span className={cs(styles.tile, styles.countTile)} aria-hidden="true">
      <small className={cs(styles.tileText, styles.countLabel)}>✓ {formatNumber(count)} tests passed</small>
      <strong className={styles.countValue}>0</strong>
      <em className={styles.countStrip}>actually test anything</em>
    </span>
  );
}

export function SlowTile(): JSX.Element {
  return (
    <span className={styles.tile} aria-hidden="true">
      <small className={styles.tileText}>page loading…</small>
      <strong className={styles.slowValue}>8.4s</strong>
      <span className={styles.slowBar} />
    </span>
  );
}
