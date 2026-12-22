import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, linkSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { Script } from 'node:vm';
import { approved, animalMobile } from './approved.mjs';

function build() {
  const result = spawnSync(process.execPath, ['scripts/build.mjs'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  return readFileSync('dist/index.html', 'utf8');
}

test('只接受一般輸出目錄及獨立的 index.html，不改動連結指向的檔案', t => {
  const dir = mkdtempSync(join(tmpdir(), 'motion-arcade-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const path of ['scripts/build.mjs', 'index.html', 'assets', 'src']) {
    cpSync(path, join(dir, path), { recursive: true });
  }
  const run = () => spawnSync(process.execPath, ['scripts/build.mjs'], { cwd: dir, encoding: 'utf8' });
  const out = join(dir, 'dist');
  const other = join(dir, 'other');
  mkdirSync(other);
  symlinkSync(other, out, 'junction');
  assert.match(run().stderr, /dist 必須是一般目錄/);
  assert.deepEqual(readdirSync(other), []);
  rmSync(out);
  mkdirSync(out);
  const original = join(other, 'original.html');
  writeFileSync(original, '保留');
  linkSync(original, join(out, 'index.html'));
  assert.match(run().stderr, /非公開輸出/);
  assert.equal(readFileSync(original, 'utf8'), '保留');
});

test('正式發布只輸出一個可下載、可重建的獨立 HTML', () => {
  const html = build();
  assert.deepEqual(readdirSync('dist'), ['index.html']);
  assert.ok(html.includes('lang="zh-Hant"') && html.includes('<noscript>'));
  assert.doesNotMatch(html, /getUserMedia|<iframe|<video|<script[^>]+src=|rel="stylesheet"|\b(?:src|href)="(?:file:|\.\/)|\.zip\b|\.xlsx\b|%%[A-Z]+%%|\bundefined\b/i);
  assert.ok(html.includes('download="動作之間_十款遊戲大廳.html"'));
  assert.ok(html.includes('<title>動作之間｜遊戲大廳</title>'));
  const guide = html.split('<dialog id="how-to"')[1].split('</dialog>')[0];
  assert.match(guide, /雀局・台灣麻將.*免攝影機/);
  assert.match(guide, /小星星太鼓.*雙手反應日曆.*攝影機/);
  assert.match(html, /<option>益智桌遊<\/option>/);
  assert.match(html, /<option>音樂節奏<\/option>/);
  assert.equal((html.match(/<img /g)||[]).length, approved.length + 4);
  assert.equal((html.match(/src="data:image\/svg\+xml;base64,/g)||[]).length, approved.length);
  assert.equal((html.match(/src="data:image\/webp;base64,/g)||[]).length, 4);
  const js = html.match(/<script>([\s\S]+?)<\/script>/)[1];
  assert.doesNotThrow(() => new Script(js));
  assert.ok(build() === html, '同一版本重建結果應一致');
});

test('無 JavaScript 時仍有十個原站入口，系列只在三款介紹中顯示', () => {
  const html = build();
  const cards = [...html.matchAll(/<article class="project-card" data-id="([^"]+)"[^>]*>\s*<a class="launch" href="([^"]+)"[^>]*>[\s\S]*?<h2[^>]*>([^<]+)<\/h2>/g)];
  assert.deepEqual(cards.map(([,id,url,title])=>[id,title,url]), approved);
  const destinations = [...html.matchAll(/<a [^>]*href="(https:[^"]+)"[^>]*>/g)];
  const expected = ['https://951222-1.github.io/motion-arcade/', animalMobile, ...approved.flatMap(([, , url]) => [url, url])];
  assert.deepEqual(destinations.map(([,url]) => url).sort(), expected.sort());
  for (const [tag] of destinations) assert.match(tag, /target="_blank" rel="noopener noreferrer"/);
  const main = html.split('</main>')[0];
  assert.doesNotMatch(main, /作品系列|樂齡動動樂|作者|遊玩提醒|遊戲模式|怎麼玩/);
  const series = [...html.matchAll(/<dialog [^>]*id="about-([^"]+)"[^>]*>([\s\S]*?)<\/dialog>/g)]
    .filter(([, , body]) => body.includes('作品系列：樂齡動動樂'));
  assert.deepEqual(series.map(([, id]) => id), ['red-envelope','rock-paper-scissors','grocery']);
});
