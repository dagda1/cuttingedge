import cs from 'classnames';

import { useInView } from '~/design/useInView';

import * as styles from './Cases.css';

interface CaseStudy {
  title: string;
  text: string;
  file: string;
  status: string;
  source: string;
  note: string;
}

const cases: readonly CaseStudy[] = [
  {
    title: 'Hollow tests',
    text: 'Thousands of them, and a coverage report in the high nineties. Coverage only counts the lines a test runs, so tests that check nothing still score. Delete the feature and every one still passes.',
    file: 'Checkout.test.tsx',
    status: '✓ passed · 97% covered',
    source: "it('renders checkout', () => {\n  render(<Checkout />);\n  expect(true).toBe(true);\n});\n",
    note: '// asserts nothing',
  },
  {
    title: 'Duplication',
    text: 'Every prompt starts from scratch, so every prompt writes its own date formatter, its own fetch wrapper, its own button. Fix a bug in one and four copies still have it.',
    file: 'src/',
    status: '✓ passed',
    source: 'utils/debounce.ts\nlib/debounce.ts\nhooks/debounce.ts\nshared/debounce.ts\nfeatures/cart/debounce.ts\n',
    note: '// the same helper, five times',
  },
  {
    title: 'Bloat',
    text: 'Nothing gets deleted, because nothing looks wrong. Dead components, spare dependencies and abandoned abstractions pile up until nobody can say what is safe to remove.',
    file: 'InvoiceRow.tsx',
    status: '✓ passed',
    source: "import moment from 'moment';\nimport dayjs from 'dayjs';\nimport { format } from 'date-fns';\n",
    note: '// three libraries, one date',
  },
  {
    title: 'Slow sites',
    text: "It flies on the developer's laptop. On a customer's phone it is megabytes of JavaScript, request waterfalls and components that re-render on every keystroke.",
    file: 'useUser.ts',
    status: '✓ passed',
    source: "useEffect(() => {\n  fetch('/api/user')\n    .then((r) => r.json())\n    .then(setUser);\n}, [user]);\n",
    note: '// refetches every time it succeeds',
  },
];

interface CaseProps {
  study: CaseStudy;
  position: string;
}

function Case({ study, position }: CaseProps): JSX.Element {
  const [ref, inView] = useInView<HTMLElement>(0.25);

  return (
    <article ref={ref} className={cs(styles.item, { [styles.itemIn]: inView })}>
      <div>
        <span className={styles.index}>{position}</span>
        <h3 className={styles.title}>{study.title}</h3>
        <p className={styles.summary}>{study.text}</p>
      </div>
      <div className={styles.code}>
        <header className={styles.codeHeader}>
          <span>{study.file}</span>
          <b className={styles.status}>{study.status}</b>
        </header>
        <pre className={styles.source}>
          {study.source}
          <span className={styles.note}>{study.note}</span>
        </pre>
      </div>
    </article>
  );
}

export function Cases(): JSX.Element {
  return (
    <>
      {cases.map((study, index) => (
        <Case key={study.title} study={study} position={`${index + 1}/${cases.length}`} />
      ))}
    </>
  );
}
