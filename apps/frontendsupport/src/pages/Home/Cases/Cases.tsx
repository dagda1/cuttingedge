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
    title: 'The lost sale',
    text: "Customers don't wait. A slow page sends them somewhere else.",
    file: 'Search.tsx',
    status: '✓ passed',
    source:
      'const [results, setResults] = useState([]);\n\nuseEffect(() => {\n  setResults(products.filter(matches(query)));\n}, [products, query]);\n',
    note: '// two renders for every keystroke',
  },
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
    title: 'The prompting bill',
    text: "A feature should start as a spec, with failing tests written up front. Without one, it's built by constant prompting that never ends: a guess, a correction, another correction. Every prompt re-reads the code and racks up the bill, and no two developers get the same result.",
    file: 'chat',
    status: '✓ passed',
    source:
      '> add order search\n> no, search by customer too\n> not like that, use the existing table\n> you broke the filters\n> now fix the tests\n> ...\n',
    note: '// prompt 23, same feature',
  },
  {
    title: 'The wage bill',
    text: 'Every prompt starts from scratch, so every prompt writes its own date formatter, its own fetch wrapper, its own button. Nothing gets deleted, because nothing looks wrong. Fix a bug in one copy and four still have it.',
    file: 'src/',
    status: '✓ passed',
    source: 'utils/debounce.ts\nlib/debounce.ts\nhooks/debounce.ts\nshared/debounce.ts\nfeatures/cart/debounce.ts\n',
    note: '// the same helper, five times',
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
        <p className={styles.lead}>The LLM&apos;s goal is plausible, not correct.</p>
        <p className={styles.leadSub}>You pay for the difference.</p>
      </section>
      {cases.map((study, index) => (
        <Case key={study.title} study={study} position={`${index + 1}/${cases.length}`} />
      ))}
    </>
  );
}
