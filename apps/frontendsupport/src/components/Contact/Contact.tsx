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
        <p className={styles.footText}>AI slop is costing you $$$</p>
        <p className={styles.footText}>If your bills don&apos;t come down, you don&apos;t pay.</p>
      </div>
    </section>
  );
}
