// After the client build, render the page once on the server and write it into dist/index.html,
// so the text and layout are there before any script runs (and for search engines).
import { readFileSync, writeFileSync, rmSync } from 'node:fs';

const { render } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url).href);
const file = new URL('../dist/index.html', import.meta.url);
const html = readFileSync(file, 'utf8');
if (!html.includes('<!--app-->')) throw new Error('dist/index.html has no <!--app--> marker');
writeFileSync(file, html.replace('<!--app-->', render()));
rmSync(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true });
console.log('prerendered dist/index.html');
