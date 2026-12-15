import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../src/catalog.mjs';
import { cardHTML, detailHTML, escapeHTML } from '../src/render.mjs';

test('作品卡片與詳細介紹保留可辨識入口與全部玩法', () => {
  for (const p of projects) {
    const card = cardHTML(p);
    assert.ok(card.includes(`href="${p.url}"`));
    assert.ok(card.includes('target="_blank" rel="noopener noreferrer"'));
    assert.ok(card.includes(`alt="${p.imageAlt}"`));
    assert.ok(card.includes(`data-project="${p.id}"`));
    assert.ok(card.includes('開始遊玩'));
    const detail = detailHTML(p);
    for (const mode of p.modes) assert.ok(detail.includes(mode));
    for (const step of p.steps) assert.ok(detail.includes(step));
    assert.ok(detail.includes(p.safety));
    assert.ok(detail.includes(p.url));
    assert.ok(detail.includes('網站實際畫面'));
  }
});

test('文字內容做 HTML 編碼，避免注入標籤與屬性', () => {
  assert.equal(escapeHTML('<script>"&\''), '&lt;script&gt;&quot;&amp;&#39;');
});
