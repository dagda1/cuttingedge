import { type ChromeLink, SiteChrome } from '~/design/SiteChrome';

const links: readonly ChromeLink[] = [
  { label: 'blog', to: '/posts' },
  { label: 'proof', to: '/testimonials' },
  { label: 'about', to: '/about' },
  { label: 'contact', to: '/contact' },
];

export function Header(): JSX.Element {
  return <SiteChrome links={links} />;
}
