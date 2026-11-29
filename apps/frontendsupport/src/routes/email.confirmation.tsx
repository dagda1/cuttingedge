import { Box, Heading } from '@cutting/component-library';

import { content } from '~/design/SitePage.css';

export default function ContactConfirmation(): JSX.Element {
  return (
    <Box className={content} width="full" height="full" display="flex" alignItems="center" justifyContent="center">
      <Heading level="1">Thank you for your enquiry, we&lsquo;ll get back to you as soon as possible.</Heading>
    </Box>
  );
}
