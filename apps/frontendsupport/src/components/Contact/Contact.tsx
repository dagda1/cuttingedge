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
        <p className={styles.footText}>AI needs good code to write good code.</p>
        <p className={styles.footText}>Nothing up front: you pay only if the audit&apos;s numbers improve.</p>
      </div>
    </section>
  );
}
