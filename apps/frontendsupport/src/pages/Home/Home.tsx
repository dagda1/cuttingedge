import { useRef } from 'react';

import { it } from '~/design/text.css';

import { Bomb } from './Bomb/Bomb';
import { Blocked } from './Cases/Blocked';
import { Cases } from './Cases/Cases';
import { Close } from './Close/Close';
import { Hero } from './Hero/Hero';
import * as styles from './Home.css';
import { Marquee, Steps } from './Method/Method';
import { Problems } from './Problems/Problems';
import { GoalStatement, GuaranteeStatement, GuardStatement, WorseStatement } from './Statement/Statement';
import { useViewportHeight } from './viewport';

export function Home(): JSX.Element {
  const home = useRef<HTMLDivElement>(null);

  useViewportHeight(home);

  return (
    <div ref={home} className={styles.home}>
      <Hero />
      <Bomb />
      <div className={styles.dark}>
        <WorseStatement />
        <Problems />
        <h2 className={styles.heading}>
          <span className={`${it} ${styles.headingLine}`}>What&apos;s</span>
          <span className={styles.headingLine}>underneath</span>
        </h2>
        <Cases />
        <GoalStatement />
        <Marquee />
        <Steps />
        <GuaranteeStatement />
        <GuardStatement />
        <Blocked />
      </div>
      <div className={styles.scallop} aria-hidden="true" />
      <Close />
    </div>
  );
}
