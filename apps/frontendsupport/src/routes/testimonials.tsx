import { Box, C2Testimonial, DSTestimonial, PageBlock, Redhatestimonial } from '@cutting/component-library';

import { ContactButtons } from '~/components/Contact/ContactButtons';
import { PageTitle } from '~/design/PageTitle';
import * as styles from '~/design/pageTitle.css';
import { content } from '~/design/SitePage.css';

export default function Testimonials(): JSX.Element {
  return (
    <section className={content}>
      <PageTitle lead="Testimonials" />
      <div className={styles.foot}>
        <p className={styles.footText}>The true measure of success.</p>
      </div>
      <Box display="flex" justifyContent="center" className={styles.body}>
        <PageBlock>
          <DSTestimonial />
          <C2Testimonial />
          <Redhatestimonial />
        </PageBlock>
      </Box>
      <div className={styles.actions}>
        <ContactButtons justify="center" />
      </div>
    </section>
  );
}
