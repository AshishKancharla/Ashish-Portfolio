import { copyFile, mkdir } from 'node:fs/promises';
const assets = ['index.html', 'style.css', 'portfolio.js', 'favicon.svg'];
await mkdir('dist', { recursive: true });
await Promise.all(assets.map(file => copyFile(file, 'dist/' + file)));
