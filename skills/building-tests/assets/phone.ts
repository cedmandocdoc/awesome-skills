import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { test } from '@playwright/test';

const run = promisify(execFile);
/** Shorter than the test's own timeout: a step that hangs is stopped here, and doesn't go on using the phone. */
const STEP_TIMEOUT = 90_000;

/** Runs one Maestro file as a step of the test. Each worker has its own phone from PHONES. */
export function onPhone(title: string, file: string, values: Record<string, string> = {}) {
  return test.step(title, async () => {
    const phone = process.env.PHONES?.split(',')[test.info().parallelIndex];
    if (!phone) throw new Error('No phone for this worker. Set PHONES to one device ID per worker.');
    const variables = Object.entries(values).flatMap(([name, value]) => ['-e', `${name}=${value}`]);
    try {
      await run('maestro', ['--device', phone, 'test', ...variables, file], { timeout: STEP_TIMEOUT });
    } catch (error) {
      const { stdout, stderr } = error as { stdout?: string; stderr?: string };
      throw new Error(`${file} failed on ${phone}\n${stdout ?? ''}\n${stderr || error}`);
    }
  });
}
