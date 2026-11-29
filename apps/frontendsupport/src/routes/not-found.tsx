import { Link } from 'react-router';

import { PageTitle } from '~/design/PageTitle';
import * as styles from '~/design/pageTitle.css';
import { content } from '~/design/SitePage.css';

export default function NotFound(): JSX.Element {
  return (
    <section className={content}>
      <PageTitle lead="Not" rest="found" />
      <div className={styles.foot}>
        <p className={styles.footText}>This page does not exist.</p>
        <p className={styles.footText}>
          <Link className={styles.textLink} to="/">
            Go to the home page
          </Link>
        </p>
      </div>
    </section>
  );
}
