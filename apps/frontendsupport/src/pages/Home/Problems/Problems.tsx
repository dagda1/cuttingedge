import cs from 'classnames';

import { useInView } from '~/design/useInView';

import * as styles from './Problems.css';

const problems = [
  'Bloated codebases',
  'Duplication everywhere',
  'Slow pages',
  'Tests that test nothing',
  'Long CI runs',
  'More code, more problems',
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
