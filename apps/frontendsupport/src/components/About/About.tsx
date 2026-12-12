import { Box, Heading, List, PageBlock, Stack, Text, TextLink } from '@cutting/component-library';

import { PageTitle } from '~/design/PageTitle';
import * as styles from '~/design/pageTitle.css';

import { ContactButtons } from '../Contact/ContactButtons';
import { LazyLoadedImage } from '../LazyLoadedImage/LazyLoadedImage';

const startedYear = 2000;

export function About(): JSX.Element {
  const years = new Date().getFullYear() - startedYear;

  return (
    <section>
      <PageTitle lead={`${years}+ years`} rest="experience" />
      <Box display="flex" justifyContent="center" className={styles.body}>
        <PageBlock>
          <Stack space="large">
            <Box>
              <LazyLoadedImage
                src="https://res.cloudinary.com/ddospxsc8/image/upload/v1690230987/me_voddxj.png"
                layout="constrained"
                alt="Paul Cowan"
                loading="lazy"
              />
            </Box>
            <Heading level="2">
              <TextLink external href="https://www.linkedin.com/in/paul-cowan-19bb1116/">
                Paul Cowan
              </TextLink>
            </Heading>

            <Text component="p">
              I stop AI slop costing you money. I measure what your codebase costs you in AI bills, CI bills and lost
              customers, cut it down, and prove it with the same numbers.
            </Text>
            <Text component="p">
              I’m an open-source fanatic with countless&nbsp;
              <TextLink
                external
                href="https://cutting.scot/oss"
                data-testid="external-link"
                rel="noopener noreferrer"
                target="_blank"
              >
                merged pull requests
              </TextLink>
              &nbsp;across numerous major repositories.
            </Text>
            <Text component="p">
              I write professionally for&nbsp;
              <TextLink external href="https://blog.logrocket.com/author/paulcowan/">
                LogRocket
              </TextLink>
              &nbsp;and on my own&nbsp;
              <TextLink external href="https://thesoftwaresimpleton.com">
                personal blog
              </TextLink>
              , often about practical web performance.
            </Text>
            <Text component="p">
              I have {years}+ years of experience shipping and improving frontends for organisations such as:
            </Text>
            <List>
              <Text>
                The digital transformation of disclosure scotland for both the&nbsp;
                <TextLink external href="https://basic.apply.disclosure.scot">
                  basic disclosure&nbsp;
                </TextLink>
                and the&nbsp;
                <TextLink external href="https://csg.apply.disclosure.scot">
                  PVG scheme&nbsp;
                </TextLink>
                digital online forms that replaced legacy or paper based alternatives.
              </Text>
              <Text>
                <TextLink external href="https://waitrose.com">
                  waitrose
                </TextLink>
              </Text>
              <Text tone="primary">
                <TextLink external href="https://www.theoceanrace.com/">
                  the Volvo ocean race
                </TextLink>
              </Text>
            </List>
          </Stack>
        </PageBlock>
      </Box>
      <div className={styles.actions}>
        <ContactButtons justify="center" />
      </div>
    </section>
  );
}
