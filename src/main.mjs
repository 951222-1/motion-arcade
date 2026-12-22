// 此函式由建置程式連同搜尋邏輯與目錄內嵌到單一 HTML。
export function startGallery(games, filterProjects) {
  'use strict';
  const byId = id => document.getElementById(id);
  const onDisk = location.protocol === 'file:';
  byId('online').hidden = !onDisk;
  byId('save').hidden = onDisk;
  const form = byId('filters');
  const cards = Array.from(document.querySelectorAll('#project-grid .project-card'));
  const count = byId('result-count');
  const empty = byId('empty');
  function render() {
    const keep = new Set(filterProjects(games, Object.fromEntries(new FormData(form))).map(game => game.id));
    for (const card of cards) card.hidden = !keep.has(card.dataset.id);
    empty.hidden = keep.size > 0;
    count.textContent = keep.size === cards.length ? `共 ${cards.length} 款遊戲` : `符合 ${keep.size} 款`;
  }
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('reset', () => queueMicrotask(render));
  byId('clear-filters').addEventListener('click', () => {
    form.reset();
    byId('search').focus({preventScroll:true});
  });
  for (const opener of document.querySelectorAll('button[aria-controls]')) {
    const dialog = byId(opener.getAttribute('aria-controls'));
    opener.addEventListener('click', () => {
      dialog.showModal();
      dialog.querySelector('.copy').scrollTop = 0;
      dialog.querySelector('[data-close]').focus({preventScroll:true});
    });
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (dialog.open) return;
      for (const detail of dialog.querySelectorAll('details')) detail.open = false;
      if (!document.querySelector('dialog[open]')) opener.focus({preventScroll:true});
    });
  }
  window.addEventListener('pageshow',render);
  render();
}
