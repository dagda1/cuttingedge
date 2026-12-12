import { useInterval } from '@cutting/hooks';
import cs from 'classnames';
import { useState } from 'react';

import { usePrefersReducedMotion } from '~/design/usePrefersReducedMotion';

import { formatNumber } from '../viewport';
import * as styles from './Tiles.css';
import { useCountUp } from './useCountUp';

const checks = ['lint passed', 'typecheck passed', '4,312 tests passed', 'build passed', 'deploy live'];

const rollingChecks = [...checks, ...checks, ...checks, ...checks].map((check, index) => ({ check, id: index }));

const bill = { start: 3100, limit: 9999, step: 1, interval: 90, still: 4800 };

const countUp = { delay: 700, duration: 2600 };

const visitors = { start: 1284, floor: 112, step: 3, interval: 400 };

const load = { startTenths: 50, limitTenths: 199, interval: 1200 };

const ci = { tests: 4312, limit: 9999, step: 1, interval: 250, costPerTest: 0.3 };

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

export function BillTile(): JSX.Element {
  const still = usePrefersReducedMotion();
  const [spent, setSpent] = useState(bill.start);

  useInterval(
    () => setSpent((current) => (current >= bill.limit ? bill.start : current + bill.step)),
    still ? null : bill.interval,
  );

  return (
    <span className={styles.tile} aria-hidden="true">
      <small className={styles.tileText}>AI bill this month</small>
      <strong className={styles.billValue}>£{formatNumber(still ? bill.still : spent)}</strong>
    </span>
  );
}

export function CountTile(): JSX.Element {
  const still = usePrefersReducedMotion();
  const counted = useCountUp(ci.tests, countUp);
  const [added, setAdded] = useState(0);

  useInterval(
    () => setAdded((current) => (ci.tests + current >= ci.limit ? 0 : current + ci.step)),
    still ? null : ci.interval,
  );

  const tests = counted + added;

  return (
    <span className={cs(styles.tile, styles.countTile)} aria-hidden="true">
      <small className={cs(styles.tileText, styles.countLabel)}>✓ {formatNumber(tests)} tests passed</small>
      <em className={styles.countBill}>CI bill £{formatNumber(tests * ci.costPerTest)}</em>
    </span>
  );
}

export function SlowTile(): JSX.Element {
  const still = usePrefersReducedMotion();
  const [users, setUsers] = useState(visitors.start);

  useInterval(
    () => setUsers((current) => Math.max(visitors.floor, current - visitors.step)),
    still || users <= visitors.floor ? null : visitors.interval,
  );

  const [tenths, setTenths] = useState(load.startTenths);

  useInterval(
    () => setTenths((current) => Math.min(load.limitTenths, current + 1)),
    still || tenths >= load.limitTenths ? null : load.interval,
  );

  return (
    <span className={styles.tile} aria-hidden="true">
      <small className={styles.tileText}>
        page loading…
        <em className={styles.gone}>active users ▼ {formatNumber(users)}</em>
      </small>
      <strong className={styles.slowValue}>{(tenths / 10).toFixed(1)}s</strong>
      <span className={styles.slowBar} />
    </span>
  );
}
