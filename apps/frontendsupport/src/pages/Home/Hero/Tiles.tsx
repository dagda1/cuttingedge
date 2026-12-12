import { useInterval } from '@cutting/hooks';
import cs from 'classnames';
import { useState } from 'react';

import { usePrefersReducedMotion } from '~/design/usePrefersReducedMotion';

import { formatNumber } from '../viewport';
import * as styles from './Tiles.css';
import { useCountUp } from './useCountUp';

const checks = ['lint passed', 'typecheck passed', '4,312 tests passed', 'build passed', 'deploy live'];

const rollingChecks = [...checks, ...checks, ...checks, ...checks].map((check, index) => ({ check, id: index }));

const prompts = [
  '> add order search',
  '> no, by customer too',
  '> use the existing table',
  '> you broke the filters',
  '> fix the tests',
  '> still failing',
  '> not like that',
  '> try again',
];

const prompting = { shown: 3, interval: 900, startBill: 1850, costPerPrompt: 2, limit: 4000 };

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
  const [sent, setSent] = useState(prompting.shown);

  useInterval(
    () => setSent((current) => (current >= prompting.limit ? prompting.shown : current + 1)),
    still ? null : prompting.interval,
  );

  const latest = Array.from({ length: prompting.shown }, (_, offset) => sent - prompting.shown + offset);

  return (
    <span className={styles.tile} aria-hidden="true">
      <small className={styles.tileText}>
        <b className={styles.tileHead}>prompting is costing you $$$</b>
        {latest.map((index) => (
          <span key={index} className={styles.prompt}>
            {prompts[index % prompts.length]}
          </span>
        ))}
      </small>
      <strong className={styles.billValue}>
        ${formatNumber(prompting.startBill + sent * prompting.costPerPrompt)}
      </strong>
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
      <em className={styles.countBill}>CI bill ${formatNumber(tests * ci.costPerTest)}</em>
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
