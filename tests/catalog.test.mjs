import test from 'node:test';
import assert from 'node:assert/strict';
import { approved, animalMobile } from './approved.mjs';
import { projects, filterProjects } from '../src/catalog.mjs';

test('內容交叉查核：淘金包含三種麻布袋玩法，開鎖明確標示鍵盤需求', () => {
  const gold = projects.find(p => p.id === 'gold');
  for (const name of ['無盡舒壓', '60 秒衝刺', '五階闖關']) assert.ok(gold.modes.some(m => m.includes(name)), name);
  const key = projects.find(p => p.id === 'key');
  assert.ok(key.controls.includes('滑鼠＋鍵盤'));
  assert.ok(key.modes.some(m => m.includes('Space')));
  assert.ok(key.steps[0].includes('鍵盤'));
});

test('人數、分類與搜尋採交集，找不到時保留真實空結果', () => {
  assert.deepEqual(filterProjects(projects, { player: '雙人' }).map(p => p.id), ['animal', 'fruit']);
  assert.deepEqual(filterProjects(projects, { category: '冒險解謎' }).map(p => p.id), ['key']);
  assert.deepEqual(filterProjects(projects, { query: '  sylva  ' }).map(p => p.id), ['key']);
  assert.deepEqual(filterProjects(projects, { query: '蜂巢', player: '雙人' }).map(p => p.id), ['fruit']);
  assert.deepEqual(filterProjects(projects, { query: '滑鼠' }).map(p => p.id), ['key', 'grocery', 'mahjong']);
  assert.deepEqual(filterProjects(projects, { player: '雙人', category: '手部互動' }), []);
  assert.deepEqual(filterProjects(projects, { query: '不存在的作品' }), []);
  assert.equal(filterProjects(projects).length, approved.length);
  assert.equal(projects.length, approved.length);
});

test('樂齡動動樂只作系列，能配合分類與人數搜尋', () => {
  const members = projects.filter(p => p.series);
  assert.deepEqual(members.map(p => p.id), ['red-envelope', 'rock-paper-scissors', 'grocery']);
  for (const p of members) {
    assert.equal(p.series, '樂齡動動樂');
    assert.ok(!p.author && !p.image);
  }
  assert.deepEqual(filterProjects(projects, { query:' 樂齡動動樂 ' }), members);
  assert.deepEqual(filterProjects(projects, { query:'樂齡', player:'雙人' }), []);
  assert.deepEqual(filterProjects(projects, { query:'樂齡', category:'上肢互動' }).map(p => p.id), ['red-envelope','grocery']);
  assert.deepEqual(filterProjects(projects, { query:'猜拳' }).map(p => p.id), ['rock-paper-scissors']);
});

test('雀局是免攝影機的單人桌遊，太鼓與雙手日曆依操作分類', () => {
  const find = (query, category) => filterProjects(projects, { query, category, player: '單人' }).map(p => p.id);
  assert.deepEqual(find('免攝影機', '益智桌遊'), ['mahjong']);
  assert.deepEqual(find('臺灣麻將'), ['mahjong']);
  assert.deepEqual(find('小星星', '音樂節奏'), ['taiko']);
  assert.deepEqual(find('握拳', '手部互動'), ['calendar']);
  assert.deepEqual(find('太鼓', '手部互動'), []);
  for (const id of ['mahjong', 'taiko', 'calendar']) {
    const game = projects.find(p => p.id === id);
    assert.deepEqual(game.players, ['單人']);
    assert.equal(game.controls.includes('鏡頭體感'), id !== 'mahjong');
    assert.ok(!game.author && !game.series && !game.image);
  }
});

test('完整收錄核定的十款遊戲、原始網址與必要介紹', () => {
  assert.deepEqual(projects.map(p => [p.id, p.title, p.url]), approved);
  assert.deepEqual(projects.filter(p => p.mobileUrl).map(p => [p.id, p.mobileUrl]), [['animal', animalMobile]]);
  assert.equal(new Set(projects.map(p => p.id)).size, approved.length);
  assert.equal(new Set(projects.map(p => p.url)).size, approved.length);
  for (const p of projects) {
    for (const field of ['title','summary','description','category','coverAlt','safety']) assert.ok(p[field], `${p.id}: ${field}`);
    if (p.image) assert.ok(p.imageAlt);
    assert.match(p.id, /^[a-z][a-z0-9-]*$/);
    assert.equal(new URL(p.url).protocol, 'https:');
    assert.ok(p.modes.length > 0);
    assert.equal(p.steps.length, 3);
    assert.ok(p.players.length > 0);
    assert.ok(p.controls.length > 0);
  }
});
