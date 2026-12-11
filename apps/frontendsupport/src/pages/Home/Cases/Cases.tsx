import cs from 'classnames';
import type { ReactNode } from 'react';

import { useInView } from '~/design/useInView';

import * as styles from './Cases.css';

export interface CaseStudy {
  title: string;
  text: string;
  file: string;
  status: string;
  source: ReactNode;
  note: string;
}

const cases: readonly CaseStudy[] = [
  {
    title: 'The AI bill',
    text: 'An agent reads before it writes, and you pay for every token it reads. In a bloated codebase that means five copies of the same helper, dead components and abandoned abstractions, on every single task.',
    file: 'agent session',
    status: '✓ passed',
    source:
      'task: add a field to the checkout form\n\nfiles read          47\ntokens in      412,000\ntokens out       9,300\n',
    note: '// 47 files read to change one',
  },
  {
    title: 'The testing bill',
    text: 'Every push runs thousands of tests that check nothing, on a codebase twice the size it needs to be. The pipeline gets slower, the invoice gets bigger, and all of it pays to keep the mess alive.',
    file: 'ci.yml',
    status: '✓ passed · 58 min',
    source:
      'install         4m 12s\nlint            6m 40s\ntypecheck       9m 05s\ntest           31m 18s\nbuild           7m 02s\n',
    note: '// 58 minutes, billed on every push',
  },
  {
    title: 'The lost sale',
    text: "It flies on the developer's laptop. On a customer's phone it is megabytes of JavaScript, request waterfalls and components that re-render on every keystroke.",
    file: 'Search.tsx',
    status: '✓ passed',
    source:
      'const [results, setResults] = useState([]);\n\nuseEffect(() => {\n  setResults(products.filter(matches(query)));\n}, [products, query]);\n',
    note: '// two renders for every keystroke',
  },
  {
    title: 'The wage bill',
    text: 'Every prompt starts from scratch, so every prompt writes its own date formatter, its own fetch wrapper, its own button. Nothing gets deleted, because nothing looks wrong. Fix a bug in one copy and four still have it.',
    file: 'src/',
    status: '✓ passed',
    source: 'utils/debounce.ts\nlib/debounce.ts\nhooks/debounce.ts\nshared/debounce.ts\nfeatures/cart/debounce.ts\n',
    note: '// the same helper, five times',
  },
];

const bills = [
  {
    name: 'The AI bill.',
    text: 'The more code there is, the more your AI reads on every task. You pay for every line.',
  },
  {
    name: 'The testing bill.',
    text: 'Thousands of tests that catch nothing still run on every change. Your CI provider charges by the minute.',
  },
  { name: 'The lost sale.', text: 'Slow pages. Customers leave before it loads.' },
  { name: 'The wage bill.', text: 'Every fix made in five places. Every feature slower than the last.' },
];

interface CaseProps {
  study: CaseStudy;
  position: string;
  outcome?: 'passed' | 'blocked';
}

export function Case({ study, position, outcome = 'passed' }: CaseProps): JSX.Element {
  const [ref, inView] = useInView<HTMLElement>(0.25);

  return (
    <article ref={ref} className={cs(styles.item, styles[outcome], { [styles.itemIn]: inView })}>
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
      <section className={styles.intro}>
        <p className={styles.lead}>AI gets it working. Then you pay to keep it working.</p>
        <p className={styles.leadSub}>It takes every shortcut to look finished. Each shortcut becomes a bill.</p>
        <ul className={styles.bills}>
          {bills.map((bill) => (
            <li key={bill.name} className={styles.bill}>
              <strong className={styles.billName}>{bill.name}</strong> {bill.text}
            </li>
          ))}
        </ul>
      </section>
      {cases.map((study, index) => (
        <Case key={study.title} study={study} position={`${index + 1}/${cases.length}`} />
      ))}
    </>
  );
}
