// Source tests retained for an explicitly permitted verification environment; not run locally.
jest.mock('node:fs', () => ({ readFileSync: jest.fn() }));
import { readFileSync } from 'node:fs';

function readVersion(metadata: unknown) {
  (readFileSync as jest.Mock).mockImplementation((filename: string) =>
    JSON.stringify(filename.endsWith('package.json') ? { version: '5.9.4' } : metadata));
  let value: any;
  jest.isolateModules(() => { value = require('./build-version').buildVersion; });
  return value;
}

describe('immutable public build metadata', () => {
  const metadata = { version: '5.9.4', phdkVersion: '5.0.0',
    commitSha: 'a'.repeat(40), builtAt: '2026-12-10T00:00:00.000Z' };
  it('exposes only allowlisted fields and freezes the artifact snapshot', () => {
    const value = readVersion({ ...metadata, secret: 'synthetic-do-not-expose' });
    expect(value).toEqual(metadata);
    expect(Object.isFrozen(value)).toBe(true);
  });
  it('does not attribute another version to this artifact', () => {
    expect(readVersion({ ...metadata, version: '5.9.3' })).toEqual({
      version: '5.9.4', phdkVersion: null, commitSha: null, builtAt: null });
  });
  it('reports absent or malformed provenance as unknown', () => {
    expect(readVersion({ ...metadata, commitSha: 'short', builtAt: 'invalid' })).toEqual({
      ...metadata, commitSha: null, builtAt: null });
    expect(readVersion(null)).toEqual({ version: '5.9.4', phdkVersion: null,
      commitSha: null, builtAt: null });
  });
});
