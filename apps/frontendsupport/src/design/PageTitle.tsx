import cs from 'classnames';

import * as styles from './pageTitle.css';
import { it } from './text.css';

interface PageTitleProps {
  lead: string;
  rest?: string;
}

export function PageTitle({ lead, rest }: PageTitleProps): JSX.Element {
  return (
    <h1 className={styles.title}>
      <span className={cs(it, styles.titleLine)}>{lead}</span>
      {!!rest && <span className={styles.titleLine}>{rest}</span>}
    </h1>
  );
}
