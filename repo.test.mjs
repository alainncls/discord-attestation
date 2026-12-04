import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

test('workflow actions are pinned to a full commit SHA', () => {
  for (const file of readdirSync('.github/workflows').filter((f) => /\.ya?ml$/.test(f))) {
    const content = readFileSync(`.github/workflows/${file}`, 'utf8');
    for (const [, ref] of content.matchAll(/uses:\s*(\S+)/g)) {
      if (ref.startsWith('./')) continue;
      assert.match(ref, /@[0-9a-f]{40}$/, `${file}: ${ref}`);
    }
  }
});

test('README pnpm version matches packageManager', () => {
  const { packageManager } = JSON.parse(readFileSync('package.json', 'utf8'));
  const version = packageManager.replace(/^pnpm@/, '').split('+')[0];
  const readme = readFileSync('README.md', 'utf8');
  assert.equal(/badge\/pnpm-([^-)]+)-/.exec(readme)?.[1], version);
  assert.equal(/\[pnpm\]\(https:\/\/pnpm\.io\/\) v(\S+)/.exec(readme)?.[1], version);
});
