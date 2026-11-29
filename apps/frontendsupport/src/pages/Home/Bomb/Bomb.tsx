import cs from 'classnames';
import { useEffect, useRef, useState } from 'react';

import { label } from '~/design/text.css';
import { usePrefersReducedMotion } from '~/design/usePrefersReducedMotion';

import { formatNumber } from '../viewport';
import * as styles from './Bomb.css';
import { type BombElements, startBomb } from './bombAnimation';
import { commits, startLines, startTests } from './commits';
import * as explosion from './Explosion.css';

const visibleCommits = 8;

type Unmounted<T> = { [K in keyof T]: T[K] | null };

function mounted(elements: Unmounted<BombElements>): BombElements | undefined {
  return Object.values(elements).every((element) => element !== null) ? (elements as BombElements) : undefined;
}

interface FeedProps {
  count: number;
}

function Feed({ count }: FeedProps): JSX.Element {
  const first = Math.max(0, count - visibleCommits);

  return (
    <div className={styles.feed} aria-hidden="true">
      {commits.slice(first, count).map((commit, offset) => {
        const latest = first + offset === count - 1;

        return (
          <div
            key={`${commit.message}-${latest ? 'latest' : 'settled'}`}
            className={cs(styles.commit, { [styles.latestCommit]: latest })}
          >
            <b className={styles.passed}>✓</b>
            <span>{commit.message}</span>
            <span className={styles.added}>+{formatNumber(commit.lines)}</span>
          </div>
        );
      })}
    </div>
  );
}

export function Bomb(): JSX.Element {
  const still = usePrefersReducedMotion();
  const [count, setCount] = useState(0);
  const [boomed, setBoomed] = useState(false);
  const pin = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const bomb = useRef<HTMLDivElement>(null);
  const lines = useRef<HTMLElement>(null);
  const tests = useRef<HTMLSpanElement>(null);
  const coverage = useRef<HTMLSpanElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const flash = useRef<HTMLDivElement>(null);
  const bits = useRef<HTMLDivElement>(null);
  const fuse = useRef<SVGPathElement>(null);
  const spark = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const elements = mounted({
      pin: pin.current,
      stage: stage.current,
      wrap: wrap.current,
      bomb: bomb.current,
      lines: lines.current,
      tests: tests.current,
      coverage: coverage.current,
      ring: ring.current,
      flash: flash.current,
      bits: bits.current,
      fuse: fuse.current,
      spark: spark.current,
    });

    if (!elements) {
      return;
    }

    return startBomb({ elements, still, onCount: setCount, onBoomed: setBoomed });
  }, [still]);

  return (
    <div className={styles.pin} ref={pin}>
      <section
        className={cs(styles.stage, { [styles.boomed]: boomed })}
        ref={stage}
        aria-label="A codebase growing, every check green, until it blows up"
      >
        <Feed count={count} />
        <div className={styles.tally} aria-hidden="true">
          <small className={cs(label, styles.tallyLabel)}>lines of code</small>
          <strong className={styles.tallyValue} ref={lines}>
            {formatNumber(startLines)}
          </strong>
          <p className={styles.tallyChecks}>
            ✓ <span ref={tests}>{startTests}</span> tests, all green
            <br />✓ <span ref={coverage}>71</span>% test coverage
          </p>
        </div>
        <div className={explosion.ring} ref={ring} />
        <div className={styles.bombWrap} ref={wrap}>
          <svg className={styles.fuse} viewBox="0 0 100 100" aria-hidden="true">
            <rect className={styles.fuseBase} x="37" y="80" width="26" height="24" />
            <path className={styles.fusePath} ref={fuse} d="M50 82 C 50 40, 86 58, 90 16" />
            <circle className={styles.spark} ref={spark} r="6" cx="90" cy="16" />
          </svg>
          <div className={styles.bomb} ref={bomb} />
        </div>
        <div className={explosion.boomText}>
          <b className={explosion.boomWord}>Boom.</b>
          <span className={explosion.boomLine}>97% test coverage. Nobody looked underneath.</span>
        </div>
        <div className={explosion.flash} ref={flash} />
        <div ref={bits} aria-hidden="true" />
        <div className={explosion.cue} aria-hidden="true">
          <span className={explosion.cueText}>keep scrolling ↓</span>
        </div>
      </section>
    </div>
  );
}
