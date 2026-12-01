import cs from 'classnames';
import { Link } from 'react-router';

import { it } from '~/design/text.css';

import * as styles from './Close.css';

export function Close(): JSX.Element {
  return (
    <section className={styles.close}>
      <h2 className={styles.title}>
        <span className={cs(it, styles.titleLine)}>Let&apos;s look</span>
        <span className={styles.titleLine}>
          <Link className={styles.go} to="/contact">
            underneath <span className={styles.goArrow}>↗</span>
          </Link>
        </span>
      </h2>
      <div className={styles.foot}>
        <p className={styles.footText}>
          Audit, clean-up, guardrails. Nothing up front: you pay only if the audit&apos;s numbers improve.
        </p>
      </div>
    </section>
  );
}
