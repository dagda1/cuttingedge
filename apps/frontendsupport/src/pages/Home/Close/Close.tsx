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
        <p className={styles.footText}>A clean codebase, so your AI writes clean code. Start with a free call.</p>
        <p className={styles.footText}>If it isn&apos;t measurably better, you don&apos;t pay.</p>
      </div>
    </section>
  );
}
