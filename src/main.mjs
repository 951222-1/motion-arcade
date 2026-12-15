import { projects, filterProjects } from './catalog.mjs';
import { cardHTML, detailHTML } from './render.mjs';

const form = document.querySelector('#filters');
const grid = document.querySelector('#project-grid');
const count = document.querySelector('#result-count');
const empty = document.querySelector('#empty-state');
const dialog = document.querySelector('#project-dialog');
let opener;

function render() {
  const values = new FormData(form);
  const matches = filterProjects(projects, Object.fromEntries(values));
  grid.innerHTML = matches.map(cardHTML).join('');
  count.textContent = matches.length === projects.length ? `${projects.length} 款作品，等你探索` : `找到 ${matches.length} / ${projects.length} 款作品`;
  empty.hidden = matches.length > 0;
}
function closeDetail() { dialog.close(); }

grid.addEventListener('click', event => {
  const button = event.target.closest('[data-project]');
  if (!button) return;
  const project = projects.find(p => p.id === button.dataset.project);
  if (!project) return;
  opener = button;
  dialog.innerHTML = detailHTML(project);
  dialog.showModal();
  document.body.classList.add('dialog-open');
});
dialog.addEventListener('click', event => {
  if (event.target.closest('[data-close]')) closeDetail();
  if (event.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeDetail();
  }
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  opener?.focus({ preventScroll: true });
});
form.addEventListener('input', render);
form.addEventListener('change', render);
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('reset', () => queueMicrotask(render));
document.querySelector('#clear-filters').addEventListener('click', () => {
  form.reset();
  document.querySelector('#search').focus({ preventScroll: true });
});
document.querySelector('#back-top').addEventListener('click', event => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.querySelector('.brand').focus({ preventScroll: true });
});
render();
