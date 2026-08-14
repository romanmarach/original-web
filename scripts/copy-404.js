import { copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const distDir = join(process.cwd(), 'dist');
const indexPath = join(distDir, 'index.html');
const notFoundPath = join(distDir, '404.html');

if (!existsSync(indexPath)) {
  throw new Error('dist/index.html does not exist. Run this script after vite build.');
}

copyFileSync(indexPath, notFoundPath);
console.log('Created dist/404.html for direct route fallback.');
