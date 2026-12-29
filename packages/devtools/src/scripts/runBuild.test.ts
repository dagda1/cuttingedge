import { afterEach, describe, expect, it, vi } from 'vitest';

import { runBuild } from './runBuild';

function stubProcessExit() {
  return vi.spyOn(process, 'exit').mockImplementation((code) => {
    throw new Error(`process.exit ${code}`);
  });
}

function captureConsoleLog(): string[] {
  const lines: string[] = [];

  vi.spyOn(console, 'log').mockImplementation((line = '') => {
    lines.push(String(line));
  });

  return lines;
}

describe('runBuild', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('logs that the build finished and does not exit', async () => {
    stubProcessExit();
    const lines = captureConsoleLog();

    await expect(runBuild('rolldown', () => Promise.resolve())).resolves.toBeUndefined();

    expect(lines.join('\n')).toContain('finished building');
  });

  it('logs which build failed, logs the error and exits with code 1', async () => {
    stubProcessExit();
    const lines = captureConsoleLog();
    const failure = new Error('entry file not found');

    await expect(runBuild('rolldown', () => Promise.reject(failure))).rejects.toThrow('process.exit 1');

    expect(lines.join('\n')).toContain('rolldown build failed');
    expect(lines.join('\n')).toContain('entry file not found');
  });
});
