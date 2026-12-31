// npm run check: syntax-check every source file, then run every test file.
// Room packs add their own files under src/scenes, src/rooms and tests, so this
// script finds them by itself and package.json never needs editing for a new room.
import { readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (name.endsWith('.js')) out.push(full);
  }
  return out;
}
let failed = 0;
const sources = [path.join(root, 'server.js'), ...walk(path.join(root, 'src')), ...walk(path.join(root, 'scripts'))];
for (const file of sources) {
  const r = spawnSync(process.execPath, ['--check', file], { stdio: 'inherit' });
  if (r.status !== 0) { failed++; console.error(`Syntax error: ${path.relative(root, file)}`); }
}
const tests = readdirSync(path.join(root, 'tests')).filter(f => f.endsWith('.test.js')).sort();
for (const file of tests) {
  const r = spawnSync(process.execPath, [path.join('tests', file)], { cwd: root, stdio: 'inherit' });
  if (r.status !== 0) { failed++; console.error(`Failed: tests/${file}`); }
}
console.log(`Checked ${sources.length} source files and ${tests.length} test files: ${failed ? failed + ' failed' : 'all passed'}.`);
process.exit(failed ? 1 : 0);
