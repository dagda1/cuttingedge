import { Box } from '@cutting/component-library';
import { useLocation } from 'react-router';

import { type ChromeLink, SiteChrome } from '~/design/SiteChrome';

import { TopNav } from './Top';
import * as styles from './Top.css';

const homeLinks: readonly ChromeLink[] = [
  { label: 'underneath', to: '/testimonials' },
  { label: 'method', to: '/about' },
  { label: 'contact', to: '/contact' },
];

const blogLinks: readonly ChromeLink[] = [
  { label: 'blog', to: '/posts' },
  { label: 'proof', to: '/testimonials' },
  { label: 'about', to: '/about' },
  { label: 'contact', to: '/contact' },
];

export function Header(): JSX.Element {
  const { pathname } = useLocation();

  if (pathname === '/') {
    return <SiteChrome links={homeLinks} />;
  }

  if (pathname.startsWith('/posts')) {
    return <SiteChrome links={blogLinks} />;
  }

  return (
    <Box position="fixed" width="full" zIndex="sticky" className={styles.header}>
      <Box height="xxxlarge" display="flex" alignItems="center" justifyContent="center" paddingY="small" width="full">
        <TopNav />
      </Box>
    </Box>
  );
}
