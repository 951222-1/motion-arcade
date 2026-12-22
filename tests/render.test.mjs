import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../src/catalog.mjs';
import { cardHTML, detailHTML, escapeHTML } from '../src/render.mjs';

test('點無字封面直接到原站，介紹才出現系列、三步驟與提醒', () => {
  const illustrations = new Set();
  for (const p of projects) {
    const card = cardHTML(p);
    assert.ok(card.includes(`href="${p.url}"`));
    assert.ok(card.includes('target="_blank" rel="noopener noreferrer"'));
    assert.ok(card.includes(`alt="${p.coverAlt}"`));
    assert.ok(card.includes(`data-project="${p.id}"`));
    assert.ok(card.includes(`aria-controls="about-${p.id}"`));
    assert.ok(card.includes('開始遊玩'));
    assert.equal(card.replace(/<[^>]+>/g,'').replace(/\s/g,''), p.title+'介紹');
    const image = card.match(/src="data:image\/svg\+xml;base64,([^" ]+)"/);
    assert.ok(image, p.id);
    const svg = Buffer.from(image[1], 'base64').toString();
    assert.ok(svg.includes('viewBox="0 0 600 480"'));
    assert.doesNotMatch(svg, /<text|<script|<image|<foreignObject|href=|onload=/i);
    illustrations.add(svg);
    const detail = detailHTML(p);
    for (const value of [...p.modes, ...p.steps, p.safety, p.url]) assert.ok(detail.includes(value), value);
    assert.ok(detail.includes(`id="about-${p.id}"`));
    assert.equal(detail.includes('作品系列：樂齡動動樂'), Boolean(p.series));
    assert.doesNotMatch(detail, /作者|製作人|組別|undefined/);
    assert.equal(detail.includes('網站實際畫面'), Boolean(p.image));
    assert.equal(detail.includes('<details>'), Boolean(p.image));
  }
  assert.equal(illustrations.size, projects.length);
});

test('新三款在介紹內說明原站實際操作，不混用其他遊戲規則', () => {
  const detail = id => detailHTML(projects.find(p => p.id === id));
  const table = detail('mahjong');
  assert.match(table, /三位電腦/);
  assert.match(table, /勝率.*手牌/);
  assert.match(table, /免攝影機/);
  assert.match(detail('taiko'), /倒數.*自動開始/);
  assert.match(detail('calendar'), /約半秒/);
  assert.match(detail('calendar'), /1 分鐘，每題 1 秒/);
});

test('名稱和系列皆編碼，非 HTTPS 入口不得產出', () => {
  const p = {...projects[0], title:'<img onerror=1>', series:'<script>惡意內容</script>'};
  assert.ok(cardHTML(p).includes('&lt;img onerror=1&gt;'));
  assert.ok(detailHTML(p).includes('&lt;script&gt;惡意內容&lt;/script&gt;'));
  assert.throws(() => cardHTML({...p, url:'javascript:void(0)'}));
  assert.throws(() => detailHTML({...p, mobileUrl:'file:///local.html'}));
});

test('文字內容做 HTML 編碼，避免注入標籤與屬性', () => {
  assert.equal(escapeHTML('<script>"&\''), '&lt;script&gt;&quot;&amp;&#39;');
});
