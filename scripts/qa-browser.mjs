import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';
import { projects } from '../src/catalog.mjs';

import { approved, animalMobile } from '../tests/approved.mjs';
import { fileURLToPath } from 'node:url';

const base = process.env.QA_URL || 'http://127.0.0.1:5188/';
const localFile = base.startsWith('file:');
const endpoint = process.env.CDP_URL || 'http://127.0.0.1:9333';
const mode = localFile ? 'file' : base.startsWith('https:') ? 'live' : 'local';
const out = new URL(`../qa-output/${mode}/`, import.meta.url);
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

  const dims=[[1440,900],[1280,720],[1024,768],[960,680],[800,900],[768,1024],[600,800],[430,860],[390,844],[360,760],[320,740]];
  await viewport(...dims[0]);
  if (localFile) await t.call('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:-1,uploadThroughput:-1});
  await t.call('Page.navigate',{url:base});
  await waitFor(`document.readyState==='complete' && document.querySelectorAll('.project-card').length===${approved.length}`);
  await t.ev(`document.querySelectorAll('#project-grid img').forEach(i=>i.loading='eager')`);
  await waitFor(`[...document.querySelectorAll('#project-grid img')].every(i=>i.complete&&i.naturalWidth>0)`);
  const metrics=[];
  for (const [w,h] of dims){
    await viewport(w,h); await t.ev('window.scrollTo(0,0)'); await delay(110);
    const item=await t.ev(`(()=>{const list=[...document.querySelectorAll('.project-card')];const rects=list.map(e=>e.getBoundingClientRect()); const a=rects[0]; return {w:innerWidth,h:innerHeight,dpr:devicePixelRatio,scale:visualViewport.scale,zoom:getComputedStyle(document.body).zoom,bg:getComputedStyle(document.documentElement).backgroundColor,first:Math.round(a.y),thumbnail:Math.round(list[0].querySelector('img').getBoundingClientRect().width),columns:rects.filter(b=>b.top===a.top).length,allVisible:rects.filter(b=>b.bottom<=innerHeight&&b.top>=0).length,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,actionVisible:document.querySelector('${localFile ? '#online' : '#save'}').checkVisibility(),cardText:list.map(e=>e.innerText.trim().replaceAll('\\n',' ')),badControls:[...document.querySelectorAll('button,a,input,select')].filter(e=>!e.closest('dialog') && !e.closest('[hidden]')&&!e.classList.contains('skip-link')&&e.checkVisibility()&&(e.getBoundingClientRect().height<43.99||e.getBoundingClientRect().width<43.99)).map(e=>e.className||e.name),longTitles:list.filter(e=>{const title=e.querySelector('h2,h3');return title && title.scrollWidth>title.clientWidth+1}).length};})()`);
    metrics.push(item);
    if ([1440,1280,390,320].includes(w)) {
      const height = await t.ev('document.documentElement.scrollHeight');
      const {data} = await t.call('Page.captureScreenshot', {format:'png', captureBeyondViewport:true, clip:{x:0,y:0,width:w,height,scale:1}});
      writeFileSync(new URL(`full-${w}.png`, out), Buffer.from(data,'base64'));
    }
    if([1440,1280,1024,768,390,320].includes(w))await shot(`${w}.png`);
    await t.ev('window.scrollTo(0,document.documentElement.scrollHeight)');
    const lastRow=await t.ev(`Array.from(document.querySelectorAll('.project-card')).slice(-2).map(card=>{
      const r=card.getBoundingClientRect(), btn=card.querySelector('.info').getBoundingClientRect();
      return r.top>=0 && r.bottom<=innerHeight && document.elementFromPoint(btn.x+btn.width/2,btn.y+btn.height/2)?.closest('button')?.dataset.project;
    })`);
    assert.deepEqual(lastRow,approved.slice(-2).map(([id])=>id),'捲到最後兩款的介紹 '+w);
    if (w===1280 || w===390) await shot(`bottom-${w}.png`);
  }
  writeFileSync(new URL('metrics.json',out),JSON.stringify(metrics,null,2));
  console.table(metrics.map(({w,h,bg,first,thumbnail,columns,allVisible,overflow})=>({w,h,bg,first,thumbnail,columns,allVisible,overflow})));
  console.log('首頁遊戲文字：',metrics[0].cardText);
  for (const [i,m] of metrics.entries()) {
    assert.equal(m.w,dims[i][0]);assert.equal(m.h,dims[i][1]);assert.equal(m.scale,1); assert.equal(m.zoom,'1'); assert.ok(Math.abs(m.dpr-1)<.001);
    assert.equal(m.bg,'rgb(255, 255, 255)','需要純白底色');
    assert.equal(m.columns,m.w>=960?4:2,'縮圖網格 '+m.w); assert.ok(m.thumbnail<370,'不能回到大截圖');
    assert.equal(m.overflow,0,'頁面不可橫向溢出 '+m.w); assert.equal(m.longTitles,0, '名稱完整顯示 '+m.w);
    assert.deepEqual(m.badControls,[],'主要控制應至少 44 px '+m.w);
    if (m.w>=960) assert.ok(m.allVisible>=Math.min(approved.length,2*m.columns),'桌機首屏至少完整顯示前兩列 '+m.w);
    if ([390,360].includes(m.w)) assert.ok(m.allVisible >= 4, '手機首屏至少完整顯示原四款 ' + m.w);
    assert.deepEqual(m.cardText.map(s=>s.replace(/\s/g,'')),approved.map(([, title])=>title+'介紹'));
  }
  assert.deepEqual(metrics.filter(m=>!m.actionVisible).map(m=>m.w),[], '各寬度均有下載或返回線上入口');
  pass('白底、十張縮圖，首頁各款只顯示名稱與介紹按鈕；各尺寸無溢出且最後兩款可捲到');
  const covers=await t.ev(`[...document.querySelectorAll('#project-grid a.launch')].map(a=>({url:a.getAttribute('href'),blank:a.target==='_blank'&&a.relList.contains('noopener')&&a.relList.contains('noreferrer'),src:a.querySelector('img').src.slice(0,26),alt:a.querySelector('img').alt}))`);
  assert.deepEqual(covers.map(a=>a.url),approved.map(([, , url])=>url));assert.ok(covers.every(a=>a.blank&&a.src.startsWith('data:image/svg+xml')&&a.alt));
  assert.equal(await t.ev(`new Set([...document.querySelectorAll('#project-grid img')].map(i=>i.src)).size`),approved.length);
  assert.equal(await t.ev(`document.querySelectorAll('iframe,video,dialog[open],script[src],link[rel=stylesheet]').length`),0);
  pass('十幅獨立封面、原始遊戲網址，未內嵌遊戲或載入外部資源');
  async function chooseCategory(label){
    const options=await t.ev(`[...document.querySelector('#category').options].map(o=>o.value)`);
    const index=options.indexOf(label);
    assert.notEqual(index,-1,`缺少分類：${label}`);
    await t.ev(`document.querySelector('#category').focus()`);
    await key('Home','Home',36);
    for(let n=0;n<index;n++) await key('ArrowDown','ArrowDown',40);
    await key('Enter','Enter',13,'\r');
    assert.equal(await t.ev(`document.querySelector('#category').value`),label);
  }
  for(const [w,h] of [[1280,720],[390,844],[320,740]]){
    await viewport(w,h); await delay(90);
    const visible=`[...document.querySelectorAll('.project-card')].filter(e=>e.checkVisibility()).map(e=>e.dataset.id)`;
    await click('input[value="雙人"]');assert.deepEqual(await t.ev(visible),['animal','fruit']);
    await click('input[value="all"]');
    await chooseCategory('音樂節奏');assert.deepEqual(await t.ev(visible),['taiko']);
    await chooseCategory('手部互動');assert.deepEqual(await t.ev(visible),['gold','rock-paper-scissors','calendar']);
    await chooseCategory('益智桌遊');assert.deepEqual(await t.ev(visible),['mahjong']);
    await click('#search');await t.call('Input.insertText',{text:'免攝影機'});
    assert.deepEqual(await t.ev(visible),['mahjong']);
    await chooseCategory('冒險解謎');assert.deepEqual(await t.ev(visible),[]);
    await click('#clear-filters');await waitFor(`document.activeElement.id==='search'`);
    await chooseCategory('冒險解謎');
    assert.deepEqual(await t.ev(visible),['key']);
    await click('input[value="雙人"]');assert.deepEqual(await t.ev(visible),[]);
    await click('#clear-filters');await waitFor(`document.activeElement.id==='search'&&document.querySelector('#category').value==='all'`);
    await t.call('Input.insertText',{text:'蜂巢'});assert.deepEqual(await t.ev(visible),['fruit']);
    await t.call('Input.insertText',{text:'abcd'});assert.deepEqual(await t.ev(visible),[]);await click('#clear-filters');await waitFor(`document.activeElement.id==='search'`);
    assert.deepEqual(await t.ev(visible),projects.map(p=>p.id));
    await t.call('Input.insertText',{text:'樂齡動動樂'});
    assert.deepEqual(await t.ev(visible),['red-envelope','rock-paper-scissors','grocery']);
    assert.equal(await t.ev(`document.querySelector('#result-count').textContent`),'符合 3 款');
    await click('input[value="雙人"]');assert.deepEqual(await t.ev(visible),[]);
    await click('#clear-filters');await waitFor(`document.activeElement.id==='search'`);
    assert.deepEqual(await t.ev(visible),approved.map(([id])=>id));
    assert.equal(await t.ev(`document.querySelector('#result-count').textContent`),`共 ${approved.length} 款遊戲`);
    pass(w+'：雙人、作品系列、搜尋、鍵盤分類、交集空結果與重設');
    for (const p of projects){
      const btn=`button[data-project="${p.id}"]`;
      if(p.id==='fruit'){await t.ev(`document.querySelector('${btn}').focus()`);await key('Enter','Enter',13,'\r');}else{await click(btn);}
      await waitFor('!!document.querySelector("dialog[open]")');
      const state=await t.ev(`(()=>{const d=document.querySelector('dialog[open]');return {text:d.innerText,steps:d.querySelectorAll('.step-list li').length,full:d.querySelector('a.primary').getAttribute('href'),overflow:d.scrollWidth-d.clientWidth,series:d.querySelector('.series')?.textContent ?? '',screenshot:d.querySelector('details')?.open ?? null};})()`);
      assert.equal(state.steps,3);assert.equal(state.overflow,0);assert.ok(state.text.includes(p.safety));assert.equal(state.full,p.url);assert.equal(state.screenshot, p.image ? false : null);
      assert.equal(state.series, p.series ? '作品系列：樂齡動動樂' : '');
      if (['grocery','mahjong','taiko','calendar'].includes(p.id)) await shot(`${p.id}-${w}.png`);
      for(const mode of p.modes)assert.ok(state.text.includes(mode),mode);
      assert.equal(await t.ev(`document.querySelector('dialog[open] a.mobile')?.href ?? null`),p.id==='animal'?animalMobile:null);
      if((p.id==='gold'&&w===1280)||(p.id==='key'&&w===390))await shot(`dialog-${w}.png`);
      if (p.image) {
        await click('dialog[open] summary');
        await waitFor(`document.querySelector('dialog[open] details[open] img')?.naturalWidth>0`);
      }
      const link=await t.ev(`(()=>{const a=document.querySelector('dialog[open] .primary');a.scrollIntoView({block:'center'});const r=a.getBoundingClientRect();return r.bottom<=innerHeight && r.top>=0 && a.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));})()`); assert.ok(link,`${p.id}: 開始遊玩應可觸及`);
      if(p.id==='animal')await click('dialog[open] [data-close]');else await key('Escape','Escape',27);
      await waitFor(`!document.querySelector('dialog[open]')&&document.activeElement===document.querySelector('${btn}')`);
    }
    await click('#guide');await waitFor(`document.querySelector('dialog[open]')?.innerText.includes('免攝影機')`);
    assert.match(await t.ev(`document.querySelector('#how-to').innerText`),/小星星太鼓.*雙手反應日曆/);
    await key('Escape','Escape',27);await waitFor(`!document.querySelector('dialog[open]') && document.activeElement.id==='guide'`);
    pass(w+'：逐款介紹、實際畫面收合、原站與手機入口、鍵盤與關閉後焦點、指南');
  }
  const net=t.events.filter(e=>e.method==='Network.requestWillBeSent'&&/^https?:/.test(e.params.request.url));
  assert.deepEqual(net.map(e=>e.params.request.url),localFile?[]:[base]);
  assert.deepEqual(await t.ev('window.__qa_errors'),[]);
  assert.equal(await t.ev(`document.querySelector('#save').hidden`),localFile);
  assert.equal(await t.ev(`document.querySelector('#online').hidden`),!localFile);
  if (localFile) {
    pass('離線瀏覽無 HTTP 請求與主控台錯誤');
    await t.call('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
  } else {
    await viewport(1280,800);
    const filename=await t.ev(`document.querySelector('#save').download`);
    assert.equal(filename,'動作之間_十款遊戲大廳.html');
    const downloadDir=new URL(`download-${Date.now()}/`,out);
    mkdirSync(downloadDir);
    await browser.call('Browser.setDownloadBehavior',{browserContextId:context,behavior:'allow',downloadPath:fileURLToPath(downloadDir),eventsEnabled:true});
    await click('#save');
    for (let i=0; i<100 && !browser.events.some(e=>e.method==='Browser.downloadProgress'&&e.params.state==='completed'); i++) await delay(120);
    const actual = readFileSync(new URL(filename,downloadDir));
    assert.ok(actual.equals(readFileSync(new URL('../dist/index.html',import.meta.url))), '下載的單檔需與正式建置相同');
    pass('線上大廳沒有外部資源或主控台錯誤，按鈕下載與建置一致');
  }
  await viewport(1280,800);
  for(const p of projects){
    const openedBefore=t.events.filter(e=>e.method==='Page.windowOpen').length;
    await click(`[data-id="${p.id}"] .launch img`);await delay(350);
    const events=t.events.filter(e=>e.method==='Page.windowOpen');assert.equal(events.length,openedBefore+1);assert.equal(events.at(-1).params.url,new URL(p.url).href);
    const owned=(await browser.call('Target.getTargets')).targetInfos.filter(item=>item.browserContextId===context&&item.type==='page'&&item.targetId!==targetId);
    assert.equal(owned.length,1); await browser.call('Target.closeTarget',{targetId:owned[0].targetId});await browser.call('Target.activateTarget',{targetId});
  }
  pass('點十張縮圖各另開正確遊戲分頁');
  await t.call('Emulation.setScriptExecutionDisabled', {value:true});
  const priorLoads = t.events.filter(e=>e.method==='Page.loadEventFired').length;
  await t.call('Page.reload',{ignoreCache:true});
  for (let i=0; i<100 && t.events.filter(e=>e.method==='Page.loadEventFired').length===priorLoads; i++) await delay(100);
  assert.ok(t.events.filter(e=>e.method==='Page.loadEventFired').length>priorLoads);
  const doc = await t.call('DOM.getDocument');
  const links = await t.call('DOM.querySelectorAll',{nodeId:doc.root.nodeId, selector:'.project-card a.launch'});
  assert.equal(links.nodeIds.length,approved.length);
  for (const [i, nodeId] of links.nodeIds.entries()) {
    const {attributes} = await t.call('DOM.getAttributes',{nodeId});
    assert.equal(attributes[attributes.indexOf('href')+1],approved[i][2]);
  }
  pass('停用 JavaScript 仍有十個遊玩入口');
  writeFileSync(new URL('report.md',out),'# 縮圖版驗證\n\n'+base+'\n\n'+checks.map(c=>'- 通過：'+c.name).join('\n')+'\n\n尺寸量測見 metrics.json。範圍為 HTML 作品入口，不含遊戲鏡頭與實體手機驗證。\n');
} catch(err){
  if(t) {try {await t.call('Page.bringToFront');const {data}=await t.call('Page.captureScreenshot',{format:'png'});writeFileSync(new URL('failure.png',out),Buffer.from(data,'base64'));}catch{}}
  throw err;
} finally { t?.close();await browser.call('Target.disposeBrowserContext',{browserContextId:context});browser.close(); }
