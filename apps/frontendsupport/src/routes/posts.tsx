import { Outlet } from 'react-router';

import { SiteFooter } from '~/design/SiteFooter';
import { SitePage } from '~/design/SitePage';

export default function Services(): JSX.Element {
  return (
    <SitePage>
      <Outlet />
      <SiteFooter />
    </SitePage>
  );
}
