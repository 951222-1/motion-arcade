import { readFileSync } from 'node:fs';
import { animal, fruit } from './covers/art.mjs';
import { gold, key } from './covers/adventure.mjs';
import { envelope, gestures, grocery } from './covers/senior.mjs';
import { mahjong, taiko, calendar } from './covers/play.mjs';

const covers = { animal, fruit, gold, key, 'red-envelope': envelope, 'rock-paper-scissors': gestures, grocery, mahjong, taiko, calendar };
export function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function href(url) {
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:' || parsed.username || parsed.password) throw new Error('只接受公開 HTTPS 入口');
  return escapeHTML(url);
}

export function svgData(svg) {
  return 'data:image/svg+xml;base64,' + Buffer.from(svg.replaceAll('\r\n','\n')).toString('base64');
}

export const icon=(path,size=20)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
export const external=icon('<path d="M5 19L19 5M5 5H19V19"/>',17);
const info=icon('<circle cx="12" cy="12" r="9.4"/><path d="M12 11V16M12 7.3V7.5" stroke-width="2.2"/>');
const play=icon('<path d="M5.5 4.6Q5.5 1.9 8 3.4L20 10.6Q22.3 12 20 13.4L8 20.6Q5.5 22.1 5.5 19.4Z" fill="currentColor" stroke="none"/>');
export const close=`<button data-close type="button" aria-label="關閉" autofocus>${icon('<path d="M6 6L18 18M18 6L6 18"/>',22)}</button>`;
const ext='target="_blank" rel="noopener noreferrer"';

export function cardHTML({id, title, url, coverAlt}) {
  if (!/^[a-z][a-z0-9-]*$/.test(id) || !Object.hasOwn(covers, id)) throw new Error(`未設定封面：${id}`);
  return `      <article class="project-card" data-id="${id}" aria-labelledby="name-${id}">
        <a class="launch" href="${href(url)}" ${ext} aria-label="開始遊玩${escapeHTML(title)}（另開分頁）">
          <span class="picture"><img width="600" height="480" alt="${escapeHTML(coverAlt)}" src="${svgData(covers[id])}"><span class="play">${play}</span></span>
          <h2 id="name-${id}">${escapeHTML(title)}</h2>
        </a>
        <button class="info" data-project="${id}" type="button" aria-label="${escapeHTML(title)}介紹" aria-controls="about-${id}" aria-haspopup="dialog">${info}介紹</button>
      </article>`;
}

const items = values => values.map(x => `<li>${escapeHTML(x)}</li>`).join('');

function screenshot(p) {
  if (!p.image) return '';
  if (!/^[a-z][a-z0-9-]*$/.test(p.id) || p.image !== `./assets/${p.id}.webp`) throw new Error('截圖路徑有誤');
  const data = readFileSync(new URL('../' + p.image, import.meta.url)).toString('base64');
  return `<details><summary>查看網站實際畫面（未啟用攝影機）</summary>
    <img alt="${escapeHTML(p.imageAlt)}" loading="lazy" width="1200" height="800" src="data:image/webp;base64,${data}"></details>`;
}

export function detailHTML(p) {
  const id = escapeHTML(p.id);
  const series = p.series ? `<p class="series">作品系列：${escapeHTML(p.series)}</p>` : '';
  return `  <dialog aria-labelledby="title-${id}" id="about-${id}">
    <div class="panel">
      <header class="panel-heading"><h2 id="title-${id}">${escapeHTML(p.fullTitle||p.title)}</h2>${close}</header>
      <div class="copy" tabindex="0" aria-label="${escapeHTML(p.title)}玩法與注意事項">
        <p class="facts"><span>${escapeHTML(p.category)}</span><span>${escapeHTML(p.players.join('／'))}</span><span>${escapeHTML(p.controls.join('、'))}</span></p>
        ${series}
        <p>${escapeHTML(p.description)}</p>
        <h3>怎麼玩？</h3><ol class="step-list">${items(p.steps)}</ol>
        <h3>玩法與選項</h3><ul>${items(p.modes)}</ul>
        <aside><strong>遊玩提醒</strong>${escapeHTML(p.safety)}</aside>
        ${screenshot(p)}
      </div>
      <footer class="actions">${p.mobileUrl?`<a href="${href(p.mobileUrl)}" class="mobile" ${ext} aria-label="手機版（另開分頁）">手機版 ${external}</a>`:''}<a class="primary" href="${href(p.url)}" ${ext} aria-label="開始遊玩${escapeHTML(p.title)}（另開分頁）">開始遊玩 ${external}</a></footer>
    </div>
  </dialog>`;
}
