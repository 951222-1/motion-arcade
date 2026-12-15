export function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
const external = 'target="_blank" rel="noopener noreferrer"';
const tags = p => `<span class="tag category">${escapeHTML(p.category)}</span><span class="tag">${p.players.join('／')}</span>`;
export function cardHTML(p) {
  return `<article class="project-card theme-${escapeHTML(p.theme)}" aria-labelledby="title-${p.id}">
    <button type="button" class="preview-button" data-project="${p.id}" aria-label="查看${escapeHTML(p.title)}介紹">
      <img src="${p.image}" alt="${escapeHTML(p.imageAlt)}" width="1200" height="800" loading="lazy">
      <span class="image-label">網站實際畫面 <span aria-hidden="true">↗</span></span>
    </button>
    <div class="card-body"><div class="tags">${tags(p)}</div>
      <h3 id="title-${p.id}">${escapeHTML(p.title)}</h3><p class="card-subtitle">${escapeHTML(p.subtitle)}</p>
      <p class="card-summary">${escapeHTML(p.summary)}</p>
      <p class="control-label">${p.controls.map(escapeHTML).join(' · ')}</p>
      <div class="card-actions"><a class="button primary" href="${p.url}" ${external} aria-label="開始遊玩${escapeHTML(p.title)}（另開分頁）">開始遊玩 <span aria-hidden="true">↗</span></a><button class="button secondary" type="button" data-project="${p.id}">玩法介紹 <span aria-hidden="true">＋</span></button></div>
    </div></article>`;
}
export function detailHTML(p) {
  return `<header class="dialog-heading"><div><p class="eyebrow">作品介紹 / ${escapeHTML(p.category)}</p><h2 id="dialog-title">${escapeHTML(p.fullTitle || p.title)}</h2></div><button type="button" class="close-button" data-close autofocus aria-label="關閉作品介紹">✕</button></header>
    <div class="dialog-content"><figure class="detail-figure"><img src="${p.image}" alt="${escapeHTML(p.imageAlt)}" width="1200" height="800"><figcaption>網站實際畫面（未啟用攝影機）</figcaption></figure>
    <div class="tags">${tags(p)}<span class="tag">${p.controls.map(escapeHTML).join(' · ')}</span></div>
    <p class="detail-description">${escapeHTML(p.description)}</p>
    <div class="detail-columns"><section><h3>有哪些玩法？</h3><ul class="mode-list">${p.modes.map(m => `<li>${escapeHTML(m)}</li>`).join('')}</ul></section>
    <section><h3>怎麼開始？</h3><ol class="step-list">${p.steps.map(s => `<li>${escapeHTML(s)}</li>`).join('')}</ol></section></div>
    <aside class="safety"><h3>安心遊玩小提醒</h3><p>${escapeHTML(p.safety)}</p></aside>
    <div class="detail-actions"><a class="button primary" href="${p.url}" ${external}>開始遊玩 <span aria-hidden="true">↗</span></a>${p.mobileUrl ? `<a class="button secondary" href="${p.mobileUrl}" ${external}>開啟此作品手機版 ↗</a>` : ''}<p>將另開原作品網站；鏡頭權限由作品頁面詢問。</p></div></div>`;
}
