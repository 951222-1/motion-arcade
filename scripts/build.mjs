import { mkdirSync, copyFileSync, existsSync, readdirSync, lstatSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'dist');
const files = ['index.html', 'src/main.mjs', 'src/catalog.mjs', 'src/render.mjs', 'src/style.css', 'assets/favicon.svg', 'assets/animal.webp', 'assets/fruit.webp', 'assets/gold.webp', 'assets/key.webp'];
// 不清除任意目錄；若舊輸出包含非公開清單檔案或符號連結，拒絕發布。
function checkOutput(dir, prefix = '') {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    const rel = prefix + name;
    const stat = lstatSync(join(dir, name));
    if (stat.isSymbolicLink()) throw new Error(`建置輸出不可包含連結：${rel}`);
    if (stat.isDirectory()) {
      if (!files.some(f => f.startsWith(rel + '/'))) throw new Error(`非公開輸出目錄：${rel}`);
      checkOutput(join(dir, name), rel + '/');
    } else if (!files.includes(rel)) throw new Error(`非公開輸出檔案：${rel}`);
  }
}
if (existsSync(out) && lstatSync(out).isSymbolicLink()) throw new Error('dist 不可為符號連結');
checkOutput(out);
for (const file of files) {
  mkdirSync(dirname(resolve(out, file)), { recursive: true });
  copyFileSync(resolve(root, file), resolve(out, file));
}
console.log(`已建置 ${files.length} 個公開檔案至 dist/`);
