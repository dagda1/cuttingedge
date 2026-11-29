import { vars } from '@cutting/component-library';

export interface Commit {
  message: string;
  lines: number;
}

export const startLines = 1204;

export const startTests = 38;

export const endTests = 4312;

export const linesPerCommitLine = 9;

export const commits: readonly Commit[] = [
  { message: 'feat: checkout flow', lines: 2318 },
  { message: 'fix: date format', lines: 412 },
  { message: 'test: add 240 tests', lines: 3960 },
  { message: 'feat: new Button variant', lines: 688 },
  { message: 'fix: date format (again)', lines: 437 },
  { message: 'chore: add moment', lines: 1150 },
  { message: 'feat: dashboard', lines: 4410 },
  { message: 'test: snapshot everything', lines: 5204 },
  { message: 'refactor: copy utils to helpers', lines: 1982 },
  { message: 'feat: second fetch wrapper', lines: 903 },
  { message: 'chore: add dayjs', lines: 1310 },
  { message: 'test: add 900 tests', lines: 9120 },
  { message: 'feat: third Button', lines: 742 },
  { message: 'fix: wrap it in useEffect', lines: 96 },
  { message: 'feat: settings page', lines: 6830 },
  { message: 'test: expect(true).toBe(true)', lines: 12400 },
  { message: 'feat: rebuild the dashboard', lines: 15900 },
  { message: 'chore: add date-fns', lines: 2280 },
];

export const scraps: readonly string[] = [
  'expect(true)',
  'formatDate()',
  'useEffect',
  'moment',
  'dayjs',
  'date-fns',
  '<Button2 />',
  '<Button3 />',
  'copy(4).ts',
  '// TODO',
  'any',
  'helpers/',
  'utils/',
  'fetchWrapper2',
  '✓ passed',
  '✓ passed',
  '✓ passed',
  '.toBe(true)',
  'setState',
  'node_modules',
  'index.final.tsx',
  'legacy/',
  '+12,400',
  '+15,900',
  'snapshot',
  'export default',
];

export const scrapColors: readonly string[] = [
  vars.foregroundColor.inverse,
  vars.foregroundColor.promote,
  vars.foregroundColor.positive,
  vars.foregroundColor.inverse,
];
