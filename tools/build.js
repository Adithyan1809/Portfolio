import { cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const output = resolve(root, 'dist');

if (dirname(output) !== resolve(root)) {
  throw new Error('The build directory must be inside the project.');
}

await rm(output, { recursive: true, force: true });
await mkdir(output);
await Promise.all([
  cp(resolve(root, 'index.html'), resolve(output, 'index.html')),
  cp(resolve(root, 'studio'), resolve(output, 'studio'), { recursive: true }),
]);
console.log('Built static portfolio in dist.');
