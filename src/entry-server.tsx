import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { PROJECTS, getProjectById, getProjectPath } from './data/projects';
import {
  buildHomeHead,
  buildProjectHead,
  generateLlmsFullTxt,
  generateLlmsTxt,
  generateSitemapXml,
} from './utils/seo';

export const BUILD_DATE = __BUILD_DATE__;

export function getPrerenderRoutes(): string[] {
  return ['/', ...PROJECTS.map((p) => getProjectPath(p.id))];
}

export function render(pathname: string): { html: string; head: string } {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  const project = match ? getProjectById(match[1]) : undefined;

  const html = renderToString(
    <StrictMode>
      <App initialPathname={pathname} />
    </StrictMode>
  );

  const head = project ? buildProjectHead(project) : buildHomeHead(BUILD_DATE);
  return { html, head };
}

export { generateLlmsTxt, generateLlmsFullTxt, generateSitemapXml };
