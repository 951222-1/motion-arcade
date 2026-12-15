import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { projects, filterProjects } from '../src/catalog.mjs';

test('人數、分類與搜尋採交集，找不到時保留真實空結果', () => {
  assert.deepEqual(filterProjects(projects, { player: '雙人' }).map(p => p.id), ['animal', 'fruit']);
  assert.deepEqual(filterProjects(projects, { category: '冒險解謎' }).map(p => p.id), ['key']);
  assert.deepEqual(filterProjects(projects, { query: '  sylva  ' }).map(p => p.id), ['key']);
  assert.deepEqual(filterProjects(projects, { query: '蜂巢', player: '雙人' }).map(p => p.id), ['fruit']);
  assert.deepEqual(filterProjects(projects, { query: '滑鼠' }).map(p => p.id), ['key']);
  assert.deepEqual(filterProjects(projects, { player: '雙人', category: '手部互動' }), []);
  assert.deepEqual(filterProjects(projects, { query: '不存在的作品' }), []);
  assert.equal(filterProjects(projects).length, 4);
  assert.equal(projects.length, 4);
});

test('完整收錄指定四款作品，保留原始網址與必要介紹', () => {
  const expected = ['https://951222-1.github.io/AAAnimal/', 'https://951222-1.github.io/fruit/', 'https://951222-1.github.io/GOLD/', 'https://951222-1.github.io/key/'];
  assert.deepEqual(projects.map(p => p.url), expected);
  assert.equal(new Set(projects.map(p => p.id)).size, 4);
  for (const p of projects) {
    for (const field of ['title','summary','description','category','image','imageAlt','safety']) assert.ok(p[field], `${p.id}: ${field}`);
    assert.ok(p.modes.length > 0);
    assert.equal(p.steps.length, 3);
    assert.ok(p.players.length > 0);
    assert.ok(p.controls.length > 0);
  }
});
