import { range } from '@cutting/util';
import cs from 'classnames';
import { Fragment } from 'react';

import { it } from '~/design/text.css';
import { useInView } from '~/design/useInView';

import * as styles from './Method.css';

const words = ['audit', 'clean up', 'guardrails'];

const repeats = [...range(4)];

export function Marquee(): JSX.Element {
  return (
    <div className={styles.marquee} aria-label="Audit, clean up, guardrails">
      <div className={styles.track} aria-hidden="true">
        {repeats.map((repeat) =>
          words.map((word) => (
            <Fragment key={`${repeat}-${word}`}>
              <span className={it}>{word}</span>
              <span className={styles.dash}>—</span>
            </Fragment>
          )),
        )}
      </div>
    </div>
  );
}

export function Steps(): JSX.Element {
  const [ref, inView] = useInView<HTMLElement>(0.25);

  return (
    <section ref={ref} className={cs(styles.steps, { [styles.stepsIn]: inView })}>
      <div className={styles.step}>
        <em className={cs(it, styles.stepIndex)}>1/3</em>
        <h4 className={styles.stepTitle}>Audit</h4>
        <p className={styles.stepText}>
          A baseline in numbers: duplication, bundle size, speed, CI minutes and what your AI agent spends per task.
          Everything after is measured against it.
        </p>
      </div>
      <div className={styles.step}>
        <em className={cs(it, styles.stepIndex)}>2/3</em>
        <h4 className={styles.stepTitle}>Clean up</h4>
        <p className={styles.stepText}>Bad patterns out, so your AI only has good ones to amplify.</p>
      </div>
      <div className={styles.step}>
        <em className={cs(it, styles.stepIndex)}>3/3</em>
        <h4 className={cs(styles.stepTitle, styles.keyTitle)}>Guardrails</h4>
        <p className={styles.stepText}>
          <strong className={styles.promise}>The part that matters.</strong> Checks left in your repo that block the
          first bad pattern, before the agent amplifies it.
        </p>
      </div>
    </section>
  );
}
