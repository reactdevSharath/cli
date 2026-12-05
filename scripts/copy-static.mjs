import { copyFileSync, cpSync, mkdirSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');

mkdirSync(resolve(dist, 'assets'), { recursive: true });
readdirSync(root)
  .filter((file) => file.endsWith('.html'))
  .forEach((file) => copyFileSync(resolve(root, file), resolve(dist, file)));
copyFileSync(resolve(root, 'js', 'main.js'), resolve(dist, 'main.js'));
cpSync(resolve(root, 'assets'), resolve(dist, 'assets'), { recursive: true });

// Keep the source-level index directly previewable by double-clicking it.
copyFileSync(resolve(dist, 'styles.css'), resolve(root, 'styles.css'));
copyFileSync(resolve(root, 'js', 'main.js'), resolve(root, 'main.js'));
