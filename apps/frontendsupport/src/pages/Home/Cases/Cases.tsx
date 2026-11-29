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
    title: 'Hollow tests',
    text: 'Thousands of them, and a coverage report in the high nineties. Coverage only counts the lines a test runs, so tests that check nothing still score. Delete the feature and every one still passes.',
    file: 'Checkout.test.tsx',
    status: '✓ passed · 97% covered',
    source:
      "vi.mock('./useCheckout', () => ({\n  useCheckout: () => ({ total: '£42.00' }),\n}));\n\nit('shows the total', () => {\n  render(<Checkout />);\n  expect(screen.getByText('£42.00')).toBeVisible();\n});\n",
    note: '// tests the mock, not the checkout',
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
    file: 'price.ts',
    status: '✓ passed',
    source:
      "function getPrice(item?: Item | null): number {\n  if (!item) return 0;\n  const price = item?.price ?? item?.amount ?? 0;\n  if (typeof price === 'string') {\n    return parseFloat(price) || 0;\n  }\n  return price;\n}\n",
    note: '// Item.price is a required number',
  },
  {
    title: 'Slow sites',
    text: "It flies on the developer's laptop. On a customer's phone it is megabytes of JavaScript, request waterfalls and components that re-render on every keystroke.",
    file: 'Search.tsx',
    status: '✓ passed',
    source:
      'const [results, setResults] = useState([]);\n\nuseEffect(() => {\n  setResults(products.filter(matches(query)));\n}, [products, query]);\n',
    note: '// two renders for every keystroke',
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
      {cases.map((study, index) => (
        <Case key={study.title} study={study} position={`${index + 1}/${cases.length}`} />
      ))}
    </>
  );
}
