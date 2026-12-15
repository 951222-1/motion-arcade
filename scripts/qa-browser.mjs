import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';
import { projects } from '../src/catalog.mjs';

const base = process.env.QA_URL || 'http://127.0.0.1:5188/';
const endpoint = process.env.CDP_URL || 'http://127.0.0.1:9333';
const out = new URL('../qa-output/', import.meta.url);
mkdirSync(out, { recursive: true });
const checks = [];
class CDP {
  constructor(url) {
    this.next = 0; this.pending = new Map(); this.events = [];
    this.ws = new WebSocket(url);
    this.ready = new Promise((resolve, reject) => { this.ws.onopen = resolve; this.ws.onerror = reject; });
    this.ws.onmessage = event => {
      const message = JSON.parse(event.data);
      if (message.id) {
        const pending = this.pending.get(message.id);
        if (!pending) return;
        this.pending.delete(message.id); clearTimeout(pending.timer);
        if (message.error) pending.reject(new Error(JSON.stringify(message.error)));
        else pending.resolve(message.result);
      } else this.events.push(message);
    };
  }
  async call(method, params = {}) {
    await this.ready;
    return new Promise((resolve, reject) => {
      const id = ++this.next;
      const timer = setTimeout(() => { this.pending.delete(id); reject(new Error(`CDP timeout: ${method}`)); }, 30000);
      this.pending.set(id, { resolve, reject, timer });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async ev(expression) {
    const r = await this.call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
    return r.result.value;
  }
  close() { this.ws.close(); }
}
const info = await (await fetch(`${endpoint}/json/version`)).json();
const browser = new CDP(info.webSocketDebuggerUrl);
const context = (await browser.call('Target.createBrowserContext')).browserContextId;
let t;
try {
  const { targetId } = await browser.call('Target.createTarget', { url: 'about:blank', browserContextId: context });
  const tabs = await (await fetch(`${endpoint}/json/list`)).json();
  t = new CDP(tabs.find(tab => tab.id === targetId).webSocketDebuggerUrl);
  await t.call('Page.enable'); await t.call('Runtime.enable'); await t.call('Network.enable');
  await t.call('Network.setCacheDisabled', { cacheDisabled: true });
  await t.call('Page.addScriptToEvaluateOnNewDocument', { source: `window.__qa_errors=[]; const oldError=console.error; console.error=(...v)=>{window.__qa_errors.push(v.map(String).join(' '));oldError(...v)}; addEventListener('error',e=>window.__qa_errors.push(e.message));addEventListener('unhandledrejection',e=>window.__qa_errors.push(String(e.reason)));` });
  async function viewport(width, height) {
    await t.call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    await t.call('Emulation.setPageScaleFactor', { pageScaleFactor: 1 });
  }
  async function waitFor(expression) {
    for (let i = 0; i < 60; i++) { if (await t.ev(expression)) return; await delay(150); }
    throw new Error(`等待條件失敗：${expression}`);
  }
  async function click(selector) {
    const p = await t.ev(`(() => {const e=document.querySelector(${JSON.stringify(selector)}); e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);
    await t.call('Input.dispatchMouseEvent', { type: 'mousePressed', button: 'left', clickCount: 1, ...p });
    await t.call('Input.dispatchMouseEvent', { type: 'mouseReleased', button: 'left', clickCount: 1, ...p });
  }
  async function key(key, code, windowsVirtualKeyCode, text) {
    const params = { key, code, windowsVirtualKeyCode };
    if (text) Object.assign(params, { text, unmodifiedText: text });
    await t.call('Input.dispatchKeyEvent', { type: 'keyDown', ...params });
    await t.call('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode });
  }
  async function shot(name) {
    await t.call('Page.bringToFront');
    const { data } = await t.call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    writeFileSync(new URL(name, out), Buffer.from(data, 'base64'));
  }
  function pass(name, data = {}) { checks.push({ name, passed: true, ...data }); console.log(`PASS ${name}`, JSON.stringify(data)); }
  await viewport(1440, 960);
  await t.call('Page.navigate', { url: base });
  await waitFor(`document.querySelectorAll('.project-card').length===4`);
  // 首次載入的離屏圖片為 lazy；測試主動載入後才驗證，避免誤判為損壞。
  await t.ev(`[...document.images].forEach(i=>i.loading='eager')`);
  await waitFor(`[...document.images].every(i=>i.complete&&i.naturalWidth>0)`);
  const actual = await t.ev(`[...document.querySelectorAll('.card-actions a')].map(a=>a.href)`);
  assert.deepEqual(actual, projects.map(p => p.url));
  assert.equal(await t.ev(`document.querySelectorAll('iframe').length`), 0);
  pass('四款作品、正確原站入口、無內嵌遊戲');
  await click('input[value="雙人"]');
  assert.equal(await t.ev(`document.querySelectorAll('.project-card').length`), 2);
  pass('實際點擊雙人篩選：只顯示動物與水果');
  await click('input[value="all"]');
  await t.ev(`document.querySelector('#category').focus()`);
  await key('End', 'End', 35);
  await key('Enter', 'Enter', 13, '\r');
  assert.equal(await t.ev(`document.querySelector('#category').value`), '冒險解謎');
  assert.equal(await t.ev(`document.querySelectorAll('.project-card').length`), 1);
  pass('原生鍵盤選擇類型，顯示森之鎖匠');
  await t.ev(`document.querySelector('#filters').reset()`); await delay(50);
  await click('#search');
  await t.call('Input.insertText', { text: '蜂巢' });
  assert.equal(await t.ev(`document.querySelectorAll('.project-card').length`), 1);
  assert.equal(await t.ev(`document.querySelector('.project-card h3').textContent`), '體感彈弓射水果');
  await t.call('Input.insertText', { text: '不存在的作品' });
  assert.equal(await t.ev(`document.querySelectorAll('.project-card').length`), 0);
  assert.equal(await t.ev(`document.querySelector('#empty-state').hidden`), false);
  await click('#clear-filters');
  assert.equal(await t.ev(`document.querySelectorAll('.project-card').length`), 4);
  assert.equal(await t.ev(`document.activeElement.id`), 'search');
  pass('搜尋、真實空結果、清除篩選與焦點恢復');
  for (const p of projects) {
    await click(`.card-actions button[data-project="${p.id}"]`);
    assert.equal(await t.ev(`document.querySelector('#project-dialog').open`), true);
    assert.ok((await t.ev(`document.querySelector('#project-dialog').innerText`)).includes(p.safety));
    assert.equal(await t.ev(`document.querySelectorAll('#project-dialog .step-list li').length`), 3);
    if (p.id === 'animal') await shot('desktop-detail.png');
    await key('Escape', 'Escape', 27);
    assert.equal(await t.ev(`document.querySelector('#project-dialog').open`), false);
    assert.equal(await t.ev(`document.activeElement.dataset.project`), p.id);
  }
  pass('四款作品詳細介紹、三步教學、安全提醒、Escape 與焦點返回');
  await click('.card-actions button[data-project="key"]');
  await click('[data-close]');
  assert.equal(await t.ev(`document.querySelector('#project-dialog').open`), false);
  pass('詳細介紹關閉按鈕');
  const before = (await browser.call('Target.getTargets')).targetInfos.map(t => t.targetId);
  await click('.project-card .primary'); await delay(1000);
  const opened = (await browser.call('Target.getTargets')).targetInfos.find(t => !before.includes(t.targetId) && t.url.startsWith(projects[0].url));
  assert.ok(opened, '遊玩按鈕應實際另開原作品');
  await browser.call('Target.closeTarget', { targetId: opened.targetId });
  pass('實際點擊開始遊玩，另開正確原站分頁');
  await browser.call('Target.activateTarget', { targetId });
  for (const [width, height] of [[1440,960],[1024,768],[768,1024],[390,844],[320,740]]) {
    await viewport(width, height); await t.ev('window.scrollTo(0,0)'); await delay(120);
    const metrics = await t.ev(`({width:innerWidth,height:innerHeight,scrollWidth:document.documentElement.scrollWidth,scale:visualViewport.scale,dpr:devicePixelRatio,zoom:getComputedStyle(document.body).zoom,firstCardY:document.querySelector('.project-card').getBoundingClientRect().top,columns:getComputedStyle(document.querySelector('#project-grid')).gridTemplateColumns})`);
    assert.equal(metrics.width, width); assert.equal(metrics.dpr, 1); assert.equal(metrics.scale, 1);
    assert.ok(metrics.scrollWidth <= width, JSON.stringify(metrics));
    const small = await t.ev(`[...document.querySelectorAll('.card-actions .button,.player-filter span,#search,#category,.header-inner nav a')].filter(e=>e.checkVisibility()&&e.getBoundingClientRect().height<44).map(e=>e.outerHTML)`);
    assert.deepEqual(small, []);
    assert.ok(metrics.firstCardY < height - 120, '首張作品應在首屏開始可見');
    if (width===1440 || width===390) await shot(`${width===1440?'desktop':'mobile'}-home.png`);
    for (const p of projects) {
      await click(`.card-actions button[data-project="${p.id}"]`);
      assert.ok(await t.ev(`document.querySelector('#project-dialog').scrollHeight>0`));
      assert.ok(await t.ev(`document.querySelector('#project-dialog').getBoundingClientRect().width<=innerWidth`));
      await t.ev(`document.querySelector('#project-dialog .primary').scrollIntoView({block:'center'})`);
      const rect = await t.ev(`(() => { const r=document.querySelector('#project-dialog .primary').getBoundingClientRect();return {top:r.top,bottom:r.bottom}})()`);
      assert.ok(rect.top>=0 && rect.bottom<=height);
      if(width===390 && p.id==='key') { await t.ev(`document.querySelector('#project-dialog').scrollTop=0`); await shot('mobile-detail.png'); }
      await key('Escape','Escape',27);
    }
    pass(`${width}×${height} 無橫向溢出、44px 主要操作、四款介紹可捲動到遊玩入口`,metrics);
  }
  await t.ev('window.scrollTo(0,0)');
  await click('a[href="#guide"]');
  assert.ok(await t.ev(`document.querySelector('#guide').getBoundingClientRect().top<100`));
  await click('#back-top');
  assert.equal(await t.ev('scrollY'),0);
  pass('遊玩指南跳轉與回到頂端');
  assert.deepEqual(await t.ev('window.__qa_errors'),[]);
  const resourceErrors = t.events.filter(e=>e.method==='Network.responseReceived' && e.params.response.status>=400).map(e=>({url:e.params.response.url,status:e.params.response.status}));
  assert.deepEqual(resourceErrors,[]);
  pass('載入與互動無 console 錯誤或 HTTP 4xx/5xx');
  writeFileSync(new URL('results.json',out),JSON.stringify({base,checkedAt:new Date().toISOString(),checks},null,2));
  console.log(`瀏覽器驗證完成：${checks.length} 組檢查`);
} catch(error) {
  writeFileSync(new URL('failure.json',out),JSON.stringify({base,checks,error:String(error),stack:error.stack},null,2));
  if(t) {try{await t.call('Page.bringToFront');const r=await t.call('Page.captureScreenshot',{format:'png'});writeFileSync(new URL('failure.png',out),Buffer.from(r.data,'base64'));}catch{}}
  throw error;
} finally {
  t?.close(); await browser.call('Target.disposeBrowserContext',{browserContextId:context}); browser.close();
}
