import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { readFileSync } from 'fs'
import { execFileSync } from 'node:child_process'

const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'))
const repositoryRoot = path.resolve(__dirname, '../..')
let gitSha = process.env.RAILWAY_GIT_COMMIT_SHA || 'unavailable'
try {
  if (gitSha === 'unavailable') gitSha = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repositoryRoot, encoding: 'utf8' }).trim()
} catch { /* Source archives may not include Git metadata. */ }
const buildTimestamp = new Date().toISOString()
let phdkVersion: string | null = null
try {
  const candidate = readFileSync(path.resolve(__dirname, '.phdk-version'), 'utf8').trim()
  if (/^\d+\.\d+\.\d+$/.test(candidate)) phdkVersion = candidate
} catch { /* Archives without vendored evidence remain unverified. */ }

// https://vitejs.dev/config/
export default defineConfig(() => {
  
  return {
    plugins: [react(), {
      name: 'keledon-build-version',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'health/version.json', source: JSON.stringify({
          version: pkg.version,
          phdkVersion,
          commitSha: /^[a-f0-9]{40}$/i.test(gitSha) ? gitSha.toLowerCase() : null,
          builtAt: buildTimestamp,
        }) })
      },
    }],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          app: path.resolve(__dirname, 'app.html'),
        },
        output: {
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            supabase: ['@supabase/supabase-js'],
            ui: ['@tanstack/react-table', 'framer-motion', 'lucide-react'],
          },
        },
      },
    },
    define: {
      __APP_VERSION__: JSON.stringify(pkg.version),
      __GIT_SHA__: JSON.stringify(gitSha),
      __BUILD_TIMESTAMP__: JSON.stringify(buildTimestamp),
    },
  }
})
