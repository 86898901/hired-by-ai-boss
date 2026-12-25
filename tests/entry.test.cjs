const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');

function runEntry(t) {
  const temp = mkdtempSync(join(__dirname, 'entry-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const output = join(temp, 'output');
  const run = () => execFileSync(process.execPath, [join(__dirname, '..', 'main.ts')], {
    env: { ...process.env, OUTPUT_DIR: output },
    encoding: 'utf8',
  });
  return { run, read: () => readFileSync(join(output, 'entry.txt'), 'utf8') };
}

test('prints one nonblank line of at most 200 characters', (t) => {
  const { run } = runEntry(t);
  const stdout = run();
  assert.match(stdout, /^[^\r\n\u2028\u2029]+\n$/);
  assert.ok(stdout.trim().length > 0);
  assert.ok([...stdout.slice(0, -1)].length <= 200);
});

test('entry.txt matches stdout and repeated runs do not append', (t) => {
  const { run, read } = runEntry(t);
  const first = run();
  assert.equal(read(), first);
  assert.equal(run(), first);
  assert.equal(read(), first);
});
