import cs from 'classnames';
import { useEffect, useState } from 'react';

import { it } from '~/design/text.css';
import { useInView } from '~/design/useInView';
import { usePrefersReducedMotion } from '~/design/usePrefersReducedMotion';

import * as styles from './Blocked.css';

interface Check {
  name: string;
  blocked: string;
  fixed: string;
}

const checks: Check[] = [
  { name: 'duplication', blocked: '96% copy of src/utils/debounce.ts', fixed: 'reuses src/utils/debounce.ts' },
  { name: 'components', blocked: 'new Table built from scratch', fixed: 'uses the shared Table' },
  { name: 'errors', blocked: 'catch block swallows the error', fixed: 'error logged and rethrown' },
  { name: 'security', blocked: 'API key hardcoded in config.ts', fixed: 'key read from the environment' },
  { name: 'tests', blocked: 'still pass with the code broken', fixed: 'catch broken code' },
  { name: 'bundle', blocked: '412 kB, limit 350 kB', fixed: '338 kB' },
];

const blockedStep = checks.length + 1;
const retryStep = blockedStep + 1;
const passedStep = retryStep + checks.length + 1;

function pause(step: number): number {
  if (step === 0) {
    return 700;
  }

  if (step < blockedStep) {
    return 380;
  }

  if (step === blockedStep) {
    return 2000;
  }

  if (step === retryStep) {
    return 1100;
  }

  if (step < passedStep) {
    return 480;
  }

  return 6000;
}

export function Blocked(): JSX.Element {
  const [ref, inView] = useInView<HTMLElement>(0.35);
  const reducedMotion = usePrefersReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView || reducedMotion) {
      return;
    }

    const timer = setTimeout(() => setStep(step === passedStep ? 0 : step + 1), pause(step));

    return () => clearTimeout(timer);
  }, [inView, reducedMotion, step]);

  const current = reducedMotion ? passedStep : step;
  const failed = Math.min(current, checks.length);
  const fixed = Math.max(0, Math.min(current - retryStep, checks.length));
  const passed = current >= passedStep;

  return (
    <section
      ref={ref}
      className={styles.gate}
      aria-label="A commit written by AI fails six checks, the AI fixes each one, and the commit passes"
    >
      <div className={styles.terminal} aria-hidden="true">
        <div>
          $ git commit -m &quot;add order search&quot; <span className={styles.author}>written by your AI</span>
        </div>
        {checks.map((check, index) => {
          const isFixed = index < fixed;

          return (
            <div
              key={check.name}
              className={cs(styles.check, { [styles.shown]: index < failed, [styles.fixed]: isFixed })}
            >
              <span className={styles.name}>{check.name}</span>
              <span className={styles.mark}>{isFixed ? '✓' : '✗'}</span>
              <span className={styles.message}>{isFixed ? check.fixed : check.blocked}</span>
            </div>
          );
        })}
        <div className={cs(styles.retry, { [styles.shown]: current >= retryStep })}>
          ↻ the AI reads the failures and fixes them itself
        </div>
      </div>
      <p
        className={cs(styles.verdict, { [styles.shown]: current >= blockedStep, [styles.passed]: passed })}
        aria-hidden="true"
      >
        <span className={styles.verdictText}>
          <span className={it}>Commit</span> {passed ? 'passes.' : 'blocked.'}
        </span>
      </p>
    </section>
  );
}
