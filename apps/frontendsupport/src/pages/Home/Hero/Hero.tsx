import { it } from '~/design/text.css';

import * as styles from './Hero.css';
import { CountTile, DuplicatesTile, SlowTile, TicksTile } from './Tiles';

export function Hero(): JSX.Element {
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>
        <span className={styles.line}>
          <TicksTile />
          <span className={it}>AI code</span>
        </span>
        <span className={styles.line}>
          <span className={it}>works.</span>
          <DuplicatesTile />
        </span>
        <span className={styles.line}>
          <CountTile />
          <span>That&apos;s the</span>
        </span>
        <span className={styles.line}>
          <span className={styles.last}>Problem</span>
          <SlowTile />
          <span className={styles.arrow}>↓</span>
        </span>
      </h1>
      <p className={styles.aside}>
        * I clean up AI-written codebases and leave guardrails so they can&apos;t slip back. Nothing up front: you pay
        only if the numbers improve.
      </p>
    </section>
  );
}
