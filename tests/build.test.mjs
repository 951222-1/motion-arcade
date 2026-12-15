import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { projects } from '../src/catalog.mjs';

test('建置只包含公開網站，所有本地資源與原作品連結皆存在', () => {
  const result = spawnSync(process.execPath, ['scripts/build.mjs'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  for (const file of ['index.html', 'src/main.mjs', 'src/catalog.mjs', 'src/render.mjs', 'src/style.css', 'assets/favicon.svg']) assert.ok(existsSync(`dist/${file}`), file);
  for (const p of projects) assert.ok(existsSync(`dist/${p.image}`), p.image);
  for (const secret of ['package.json', '.git', 'tests', 'scripts', 'docs', '.env']) assert.equal(existsSync(`dist/${secret}`), false, secret);
  const html = readFileSync('dist/index.html', 'utf8');
  assert.ok(html.includes('lang="zh-Hant"'));
  assert.ok(html.includes('<noscript>'));
  for (const p of projects) assert.ok(html.includes(p.url));
  assert.equal(/getUserMedia|<iframe/i.test(html), false);
});
