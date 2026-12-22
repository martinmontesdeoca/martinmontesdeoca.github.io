import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const assetPaths = ['assets/portfolio.css', 'assets/portfolio.js', 'assets/hero-projects.js', 'assets/video-loading.js', 'visits.js'];
const versions = new Map();
for (const path of assetPaths) {
  const content = (await readFile(join(root, path), 'utf8')).replaceAll('\r\n', '\n');
  versions.set(path, createHash('sha256').update(content).digest('hex').slice(0, 12));
}

const projectPages = (await readdir(join(root, 'projects'))).filter(name => name.endsWith('.html'));
const pages = ['index.html', ...projectPages.map(name => 'projects/' + name)];
const checkOnly = process.argv.includes('--check');
let changedPages = 0;
for (const page of pages) {
  const path = join(root, page);
  const before = await readFile(path, 'utf8');
  const after = before.replace(
    /((?:href|src)=")((?:\.\.\/)?(?:assets\/(?:portfolio\.css|portfolio\.js|hero-projects\.js|video-loading\.js)|visits\.js))(?:\?v=[a-f0-9]+)?(")/g,
    (_, prefix, asset, suffix) => `${prefix}${asset}?v=${versions.get(asset.replace(/^\.\.\//, ''))}${suffix}`,
  );
  if (before === after) continue;
  changedPages += 1;
  if (!checkOnly) await writeFile(path, after);
}

if (checkOnly && changedPages > 0) {
  console.error(`Outdated asset versions in ${changedPages} pages. Run node scripts/version-assets.mjs.`);
  process.exitCode = 1;
} else {
  console.log(checkOnly ? 'Asset versions are current.' : `Updated asset versions in ${changedPages} pages.`);
}
