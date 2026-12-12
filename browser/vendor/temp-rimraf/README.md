# temp cleanup compatibility adapter

Owner-approved SEC-02 replacement for temp 0.9.4's rimraf 2 dependency only.
Preserves the callback and sync call sites, missing-path tolerance and bounded
busy retries through Node fs.rm. Paths are literal, absolute and non-root;
symlinks are removed rather than followed by native fs.rm. No shell/glob API.
This package is private and is not an installer binary or a general rimraf fork.
The lockfile must resolve temp's rimraf to this local package. It must not alter
other callers or temp's tracking, naming, permissions, or exit handlers.

Reviewed from source only; no cleanup, packaging or application test was run.
