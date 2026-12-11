import cs from 'classnames';

import { useInView } from '~/design/useInView';

import * as styles from './Problems.css';

const problems = [
  'Every feature takes longer than the last',
  'The same bug, fixed five times',
  'Customers waiting on a slow page',
  'An hour waiting for CI',
  'A CI bill that climbs every month',
  'A rising AI bill',
];

export function Problems(): JSX.Element {
  const [ref, inView] = useInView<HTMLUListElement>(0.4);

  return (
    <ul ref={ref} className={cs(styles.problems, { [styles.lit]: inView })}>
      {problems.map((problem) => (
        <li key={problem} className={styles.problem}>
          {problem}
        </li>
      ))}
    </ul>
  );
}
