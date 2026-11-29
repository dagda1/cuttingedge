import { range } from '@cutting/util';
import cs from 'classnames';
import { Fragment } from 'react';

import { it } from '~/design/tokens.css';
import { useInView } from '~/design/useInView';

import * as styles from './Method.css';

const words = ['measure', 'remove', 'prove'];

const repeats = [...range(4)];

export function Marquee(): JSX.Element {
  return (
    <div className={styles.marquee} aria-label="Measure, remove, prove">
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
        <h4 className={styles.stepTitle}>Measure</h4>
        <p className={styles.stepText}>
          I read the codebase and put numbers on it: bundle size, duplication, render cost, and what your tests actually
          assert.
        </p>
      </div>
      <div className={styles.step}>
        <em className={cs(it, styles.stepIndex)}>2/3</em>
        <h4 className={styles.stepTitle}>Remove</h4>
        <p className={styles.stepText}>
          Dead code goes. Duplicates collapse into one implementation. Hollow tests are replaced with ones that fail
          when the feature breaks.
        </p>
      </div>
      <div className={styles.step}>
        <em className={cs(it, styles.stepIndex)}>3/3</em>
        <h4 className={styles.stepTitle}>Prove</h4>
        <p className={styles.stepText}>
          The same numbers, before and after.{' '}
          <strong className={styles.promise}>If it isn&apos;t measurably better, you don&apos;t pay.</strong>
        </p>
      </div>
    </section>
  );
}
