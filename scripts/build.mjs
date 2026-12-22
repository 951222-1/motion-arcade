import { mkdirSync, writeFileSync, readFileSync, readdirSync, lstatSync } from 'node:fs';
import { Script } from 'node:vm';
import { projects, filterProjects } from '../src/catalog.mjs';
import { cardHTML, detailHTML, escapeHTML, svgData, icon, close, external } from '../src/render.mjs';
import { startGallery } from '../src/main.mjs';

const root = new URL('../', import.meta.url);
// lstat 不帶尾斜線，避免在 POSIX 系統跟隨目錄連結。
const out = new URL('dist', root);
const outputFile = new URL('dist/index.html', root);
const read = path => readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n', '\n').trimEnd();

// 不會刪除或發布清單外的檔案；拒絕以符號連結或其他目錄作為輸出。
const stat = lstatSync(out, { throwIfNoEntry: false });
if (stat && (!stat.isDirectory() || stat.isSymbolicLink())) throw new Error('dist 必須是一般目錄');
if (!stat) mkdirSync(out);
for (const entry of readdirSync(out, { withFileTypes:true })) {
  if (!entry.isFile() || entry.name !== 'index.html' || lstatSync(outputFile).nlink !== 1) {
    throw new Error(`非公開輸出：${entry.name}，請先將舊 dist 移至其他位置再建置。`);
  }
}

const brand = read('assets/favicon.svg');
// 只把搜尋欄位交給前端，卡片、介紹與連結預先渲染。
const index = projects.map(({id,title,fullTitle,subtitle,summary,description,category,series,keywords,controls,modes,players}) =>
  ({id,title,fullTitle,subtitle,summary,description,category,series,keywords,controls,modes,players}));
const data = JSON.stringify(index).replaceAll('<','\\u003c');
const js = `(${startGallery.toString()})(${data}, ${filterProjects.toString()});`;
new Script(js);

const values = {
  ICON:svgData(brand),BRAND:brand,BOOK:icon('<path d="M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20"/>'),EXTERNAL:external,
  GRID:icon('<g stroke="none" fill="currentColor"><rect x="2" y="2" width="8.5" height="8.5" rx="2.4"/><rect x="13.5" y="2" width="8.5" height="8.5" rx="2.4"/><rect x="2" y="13.5" width="8.5" height="8.5" rx="2.4"/><rect x="13.5" y="13.5" width="8.5" height="8.5" rx="2.4"/></g>',18),
  ONE:icon('<circle cx="12" cy="7" r="4"/><path d="M4 21V19C4 12 20 12 20 19V21Z"/>'),
  TWO:icon('<circle cx="8.5" cy="7.5" r="3.5"/><path d="M2 20V18C2 12 15 12 15 18V20ZM15 4Q21 7.5 15 11M18 14Q22 15 22 20"/>',22),
  SEARCH:icon('<circle cx="10" cy="10" r="7"/><path d="M15.5 15.5L21 21"/>',21), DOWN:icon('<path d="M6 9L12 15L18 9"/>',18),
  POINTER:icon('<path d="M7 8L21 14L15 15L20 20L17.5 22L13 17L11 22ZM3 3L5 5M10 1V4M1 10H4M15 5L17 3"/>'),
  DOWNLOAD: icon('<path d="M12 3v12M7 10l5 5 5-5M4 16v4h16v-4"/>',18),
  CATEGORIES: [...new Set(projects.map(p => p.category))].map(c => `<option>${escapeHTML(c)}</option>`).join(''),
  GAMES: projects.map(cardHTML).join('\n'),
  DETAILS: projects.map(detailHTML).join('\n'),
  STYLE: read('src/style.css'), BEHAVIOR: js, CLOSE: close
};
const html = read('index.html').replace(/%%([A-Z]+)%%/g, (_, name) => {
  if (!Object.hasOwn(values, name)) throw new Error(`未知欄位：${name}`);
  return values[name];
}).replaceAll('\r\n','\n') + '\n';
writeFileSync(outputFile, html, 'utf8');
console.log(`已建置 dist/index.html：${projects.length} 款遊戲，${Buffer.byteLength(html)} bytes。`);
