import { readFileSync } from 'node:fs';
import { join } from 'node:path';

type BuildVersion = {
  version: string | null;
  phdkVersion: string | null;
  commitSha: string | null;
  builtAt: string | null;
};

function loadBuildVersion(): Readonly<BuildVersion> {
  const semver = (value: unknown): string | null =>
    typeof value === 'string' && /^\d+\.\d+\.\d+$/.test(value) ? value : null;
  try {
    const pkg = JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf8'));
    let info: Record<string, unknown> = {};
    try {
      info = JSON.parse(readFileSync(join(process.cwd(), 'build-info.json'), 'utf8'));
      if (!info || typeof info !== 'object' || Array.isArray(info)) info = {};
    } catch { /* Missing build evidence remains unknown. */ }
    const matches = info.version === pkg.version;
    return Object.freeze({
      version: semver(pkg.version),
      phdkVersion: matches ? semver(info.phdkVersion) : null,
      commitSha: matches && typeof info.commitSha === 'string' && /^[a-f0-9]{40}$/.test(info.commitSha)
        ? info.commitSha : null,
      builtAt: matches && typeof info.builtAt === 'string' &&
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(info.builtAt) &&
        Number.isFinite(Date.parse(info.builtAt)) ? info.builtAt : null,
    });
  } catch {
    return Object.freeze({ version: null, phdkVersion: null, commitSha: null, builtAt: null });
  }
}

// Captured once from the deployed artifact; no request-time clock, DB or network.
export const buildVersion = loadBuildVersion();
