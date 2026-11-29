import { content } from '~/design/SitePage.css';

import { About } from '../components/About/About';

export default function Services(): JSX.Element {
  return (
    <div className={content}>
      <About />
    </div>
  );
}
