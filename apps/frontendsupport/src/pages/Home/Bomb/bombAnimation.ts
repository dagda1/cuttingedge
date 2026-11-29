import { setElementVars } from '@vanilla-extract/dynamic';

import { formatNumber, viewportHeight } from '../viewport';
import { diameter, heat } from './Bomb.css';
import { commits, endTests, linesPerCommitLine, startLines, startTests } from './commits';
import { explode } from './explosion';
import { random } from './random';

export interface BombElements {
  pin: HTMLElement;
  stage: HTMLElement;
  wrap: HTMLElement;
  bomb: HTMLElement;
  lines: HTMLElement;
  tests: HTMLElement;
  coverage: HTMLElement;
  ring: HTMLElement;
  flash: HTMLElement;
  bits: HTMLElement;
  fuse: SVGPathElement;
  spark: SVGCircleElement;
}

export interface BombOptions {
  elements: BombElements;
  still: boolean;
  onCount: (count: number) => void;
  onBoomed: (boomed: boolean) => void;
}

const buildEnd = 0.66;
const boomAt = 0.68;
const reassembleBelow = 0.55;
const boomedClassDelay = 280;

const clamp = (value: number): number => Math.max(0, Math.min(1, value));

function linesAfter(count: number): number {
  return commits.slice(0, count).reduce((total, commit) => total + commit.lines * linesPerCommitLine, startLines);
}

function testsAfter(count: number): number {
  return startTests + (endTests - startTests) * Math.pow(count / commits.length, 1.5);
}

export function startBomb({ elements, still, onCount, onBoomed }: BombOptions): () => void {
  const { pin, stage, wrap, bomb, lines, tests, coverage, ring, flash, bits, fuse, spark } = elements;
  const fuseLength = fuse.getTotalLength();
  const state = {
    progress: 0,
    shown: 0,
    lines: startLines,
    tests: startTests,
    targetLines: startLines,
    targetTests: startTests,
    pulse: 0,
  };

  let loopFrame = 0;
  let scrollFrame = 0;
  let boomedTimer = 0;
  let running = false;
  let boomed = false;
  let queued = false;
  let count = 0;

  function resize(): void {
    const width = window.innerWidth;
    const size = Math.min(width * (width <= 760 ? 0.3 : 0.16), viewportHeight() * 0.24);
    setElementVars(stage, { [diameter]: `${size}px` });
  }

  function setFuse(left: number): void {
    fuse.style.strokeDasharray = `${fuseLength * left} ${fuseLength}`;
    const point = fuse.getPointAtLength(fuseLength * left);
    spark.setAttribute('cx', String(point.x));
    spark.setAttribute('cy', String(point.y));
  }

  function setCount(next: number): void {
    if (next === count) {
      return;
    }

    if (next > count) {
      state.pulse = 0.07 + (next / commits.length) * 0.08;
    }

    count = next;
    state.targetLines = linesAfter(next);
    state.targetTests = testsAfter(next);
    onCount(next);
  }

  function loop(): void {
    state.shown += (state.progress - state.shown) * 0.2;
    state.lines += (state.targetLines - state.lines) * 0.14;
    state.tests += (state.targetTests - state.tests) * 0.14;
    lines.textContent = formatNumber(state.lines);
    tests.textContent = formatNumber(state.tests);
    coverage.textContent = String(Math.round(71 + 26 * Math.pow(Math.max(0, state.tests) / endTests, 0.7)));

    const shake = still ? 0 : Math.pow(state.shown, 2.4) * 13;
    const x = (random() - 0.5) * shake;
    const y = (random() - 0.5) * shake;
    wrap.style.transform = `translate(${x}px,${y}px) scale(${1 + state.shown * 1.55 + state.pulse})`;
    state.pulse *= 0.86;
    setElementVars(bomb, { [heat]: Math.pow(state.shown, 1.6).toFixed(3) });
    setFuse(1 - state.shown * 0.97);
    loopFrame = running && !boomed ? requestAnimationFrame(loop) : 0;
  }

  function boom(): void {
    boomed = true;
    cancelAnimationFrame(loopFrame);
    loopFrame = 0;

    if (still) {
      onBoomed(true);
      return;
    }

    explode({ stage, wrap, ring, flash, bits });
    boomedTimer = window.setTimeout(() => onBoomed(true), boomedClassDelay);
  }

  function reassemble(): void {
    boomed = false;
    window.clearTimeout(boomedTimer);
    bits.replaceChildren();
    onBoomed(false);
  }

  function frame(): void {
    queued = false;
    const bounds = pin.getBoundingClientRect();
    const progress = clamp(-bounds.top / (bounds.height - viewportHeight()));
    const build = clamp(progress / buildEnd);

    if (boomed && progress < reassembleBelow) {
      reassemble();
    }

    if (!boomed) {
      state.progress = build;
      setCount(Math.round(build * commits.length));

      if (progress >= boomAt) {
        boom();
      }
    }

    const near = bounds.top < window.innerHeight && bounds.bottom > 0;

    if (near && !boomed && !loopFrame) {
      running = true;
      loopFrame = requestAnimationFrame(loop);
    }

    if (!near) {
      running = false;
    }
  }

  function onScroll(): void {
    if (!queued) {
      queued = true;
      scrollFrame = requestAnimationFrame(frame);
    }
  }

  function onResize(): void {
    resize();
    onScroll();
  }

  resize();
  setFuse(1);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  frame();

  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    cancelAnimationFrame(loopFrame);
    cancelAnimationFrame(scrollFrame);
    window.clearTimeout(boomedTimer);
    bits.replaceChildren();
  };
}
