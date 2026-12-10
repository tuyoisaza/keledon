// Build-time metadata only. Never read credentials or contact an external service.
const { readFileSync, writeFileSync } = require('node:fs');
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const rawSha = process.env.RAILWAY_GIT_COMMIT_SHA || '';
const phdk = process.env.PHDK_BUILD_VERSION || '';
writeFileSync('build-info.json', JSON.stringify({
  version: pkg.version,
  phdkVersion: /^\d+\.\d+\.\d+$/.test(phdk) ? phdk : null,
  commitSha: /^[a-f0-9]{40}$/i.test(rawSha) ? rawSha.toLowerCase() : null,
  builtAt: new Date().toISOString(),
}) + '\n');
