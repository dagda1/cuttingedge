import { PageTitle } from '~/design/PageTitle';
import * as styles from '~/design/pageTitle.css';

import { ContactButtons } from './ContactButtons';

export function Contact(): JSX.Element {
  return (
    <section className={styles.centered}>
      <PageTitle lead="Let's" rest="talk" />
      <div className={styles.actions}>
        <ContactButtons justify="center" />
      </div>
      <div className={styles.foot}>
        <p className={styles.footText}>A clean codebase, so your AI writes clean code. Start with a free call.</p>
        <p className={styles.footText}>If it isn&apos;t measurably better, you don&apos;t pay.</p>
      </div>
    </section>
  );
}
