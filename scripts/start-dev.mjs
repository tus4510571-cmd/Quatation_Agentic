import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const rawArgs = process.argv.slice(2);

let port = process.env.PORT && /^\d+$/.test(process.env.PORT) ? process.env.PORT : '3000';
let host = '0.0.0.0';

for (let i = 0; i < rawArgs.length; i += 1) {
  const arg = rawArgs[i];
  if (arg === '-p' || arg === '--port') {
    const nextVal = rawArgs[i + 1];
    if (nextVal && /^\d+$/.test(nextVal)) {
      port = nextVal;
      i += 1;
    }
    continue;
  }
  if (arg.startsWith('--port=')) {
    const val = arg.slice('--port='.length);
    if (/^\d+$/.test(val)) port = val;
    continue;
  }
  if (arg === '-H' || arg === '--host' || arg === '--hostname') {
    const nextVal = rawArgs[i + 1];
    if (nextVal && /^[a-zA-Z0-9.:-]+$/.test(nextVal)) {
      host = nextVal;
      i += 1;
    }
    continue;
  }
  if (arg.startsWith('--host=') || arg.startsWith('--hostname=')) {
    const val = arg.slice(arg.indexOf('=') + 1);
    if (/^[a-zA-Z0-9.:-]+$/.test(val)) host = val;
    continue;
  }
  // Ignore incompatible runner flags (e.g. Vite-only flags like --strictPort or --open)
}

const nextPkgJson = require.resolve('next/package.json');
const nextBin = path.join(path.dirname(nextPkgJson), 'dist', 'bin', 'next');

const child = spawn(process.execPath, [nextBin, 'dev', '-p', port, '-H', host], {
  stdio: 'inherit',
  env: {
    ...process.env,
    PORT: port,
    HOSTNAME: host,
  },
});

const forwardSignal = (signal) => {
  if (!child.killed) {
    child.kill(signal);
  }
};

process.on('SIGINT', () => forwardSignal('SIGINT'));
process.on('SIGTERM', () => forwardSignal('SIGTERM'));

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
