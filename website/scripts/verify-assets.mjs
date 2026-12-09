import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const requiredFiles = [
  'public/favicon.ico',
  'public/apple-touch-icon.png',
  'public/robots.txt',
  'public/social/noble-og.webp',
  'public/media/brand/noble-mark.webp',
  'public/media/brand/noble-wordmark.webp',
];

const screenshots = [
  'noble-home',
  'noble-spaces',
  'noble-shields',
  'noble-settings',
  'noble-navigation',
];

for (const name of screenshots) {
  for (const w of [360, 540, 720]) {
    requiredFiles.push(`public/media/screenshots/${name}-${w}w.webp`);
  }
}

let failed = false;
for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    console.error(`MISSING ASSET: ${rel}`);
    failed = true;
    continue;
  }
  const size = fs.statSync(full).size;
  if (size === 0) {
    console.error(`EMPTY ASSET: ${rel}`);
    failed = true;
  } else if (size > 500 * 1024) {
    console.error(`OVERSIZED ASSET (${Math.round(size / 1024)} KB > 500 KB): ${rel}`);
    failed = true;
  }
}

if (failed) {
  process.exit(1);
}
console.log(`verify-assets: OK (${requiredFiles.length} required assets verified).`);
