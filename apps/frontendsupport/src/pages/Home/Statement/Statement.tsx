import cs from 'classnames';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

import { it } from '~/design/text.css';
import { useInView } from '~/design/useInView';

import * as styles from './Statement.css';

interface RowProps {
  children: ReactNode;
}

function Row({ children }: RowProps): JSX.Element {
  const [ref, inView] = useInView<HTMLSpanElement>(0.25);

  return (
    <span ref={ref} className={cs(styles.row, { [styles.rowIn]: inView })}>
      {children}
    </span>
  );
}

export function WorseStatement(): JSX.Element {
  return (
    <section className={styles.statement}>
      <Row>
        <span className={cs(it, styles.slide)}>AI doesn&apos;t</span>
      </Row>
      <Row>
        <span className={styles.slide}>ship broken</span>
      </Row>
      <Row>
        <span className={styles.slide}>
          code. <span className={cs(it, styles.inline)}>It ships</span>
        </span>
      </Row>
      <Row>
        <span className={cs(it, styles.slide)}>something worse</span>
        <span className={styles.slide}>
          <sup className={styles.footnote}>*</sup>
        </span>
      </Row>
    </section>
  );
}

export function GoalStatement(): JSX.Element {
  return (
    <section className={cs(styles.statement, styles.goal)}>
      <Row>
        <span className={cs(it, styles.slide)}>One bad</span>
      </Row>
      <Row>
        <span className={styles.slide}>pattern.</span>
      </Row>
      <Row>
        <span className={cs(it, styles.slide)}>The agent</span>
      </Row>
      <Row>
        <span className={styles.slide}>amplifies it.</span>
      </Row>
      <p className={styles.sub}>* AI needs good code to write good code.</p>
    </section>
  );
}

export function GuardStatement(): JSX.Element {
  return (
    <section className={cs(styles.statement, styles.guard)}>
      <Row>
        <span className={cs(it, styles.slide)}>I leave</span>
      </Row>
      <Row>
        <span className={cs(styles.slide, styles.key)}>guardrails.</span>
      </Row>
      <Row>
        <span className={cs(it, styles.slide)}>It can&apos;t</span>
      </Row>
      <Row>
        <span className={cs(styles.slide, styles.key)}>slip back.</span>
      </Row>
    </section>
  );
}

const measures = [
  'Your AI bill',
  'Your CI bill',
  'How long your pages take to load',
  "How much code you're paying for and don't need",
];

export function GuaranteeStatement(): JSX.Element {
  return (
    <section className={cs(styles.statement, styles.offer)}>
      <Row>
        <span className={cs(it, styles.slide)}>I measure</span>
      </Row>
      <ul className={styles.measures}>
        {measures.map((measure) => (
          <li key={measure} className={styles.measure}>
            {measure}
          </li>
        ))}
      </ul>
      <Row>
        <span className={cs(it, styles.slide)}>Nothing up front.</span>
      </Row>
      <Row>
        <span className={styles.slide}>Pay only if</span>
      </Row>
      <Row>
        <span className={cs(styles.slide, styles.key)}>they improve.</span>
      </Row>
      <Link className={styles.book} to="/contact">
        Book a free call ↗
      </Link>
    </section>
  );
}
