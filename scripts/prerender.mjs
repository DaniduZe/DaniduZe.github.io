import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distSsrDir = path.join(rootDir, 'dist-ssr');
const serverEntryPath = path.join(distSsrDir, 'entry-server.js');

const {
  BUILD_DATE,
  getPrerenderRoutes,
  render,
  generateLlmsTxt,
  generateLlmsFullTxt,
  generateSitemapXml,
} = await import(pathToFileURL(serverEntryPath).href);

const templatePath = path.join(distDir, 'index.html');
const template = fs.readFileSync(templatePath, 'utf-8');

const headStartMarker = '<!--app-head-start-->';
const headEndMarker = '<!--app-head-end-->';
const htmlMarker = '<!--app-html-->';

const headStartIdx = template.indexOf(headStartMarker);
const headEndIdx = template.indexOf(headEndMarker);
if (headStartIdx === -1 || headEndIdx === -1 || !template.includes(htmlMarker)) {
  throw new Error('dist/index.html is missing expected SSR markers.');
}

const routes = getPrerenderRoutes();

for (const route of routes) {
  const { html, head } = render(route);
  const outputHtml =
    template.slice(0, headStartIdx) +
    head +
    template
      .slice(headEndIdx + headEndMarker.length)
      .replace(htmlMarker, html);

  const outFile =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.replace(/^\/|\/$/g, ''), 'index.html');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, outputHtml, 'utf-8');
  console.log(`Prerendered ${route} -> ${path.relative(rootDir, outFile)}`);
}

fs.writeFileSync(path.join(distDir, 'llms.txt'), generateLlmsTxt(), 'utf-8');
fs.writeFileSync(path.join(distDir, 'llms-full.txt'), generateLlmsFullTxt(), 'utf-8');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), generateSitemapXml(BUILD_DATE), 'utf-8');
console.log('Generated dist/llms.txt, dist/llms-full.txt, and dist/sitemap.xml');

fs.rmSync(distSsrDir, { recursive: true, force: true });
