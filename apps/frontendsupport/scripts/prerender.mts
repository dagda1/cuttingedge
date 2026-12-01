import { extractRoutePaths, prerenderSite, type SiteMeta } from '@cutting/devtools/prerender.ts';
import Beasties from 'beasties';
import { readdir, readFile, writeFile } from 'fs/promises';
import { basename, dirname, join } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const clientDir = join(__dirname, '../dist/client');
const serverEntry = join(__dirname, '../dist/server/entry-server.js');

const BASE_URL = 'https://frontendrescue.com';

const DEFAULT_META: SiteMeta = {
  title: 'Frontend Rescue',
  description: 'Performance-first frontend.',
};

type Post = { slug: string; title: string; description: string };

const list = JSON.parse(await readFile(join(clientDir, 'posts', 'posts-list.json'), 'utf-8')) as Post[];
const postMeta = new Map(list.map((post) => [post.slug, { title: post.title, description: post.description }]));

const routes = extractRoutePaths(await readFile(join(__dirname, '../src/App.tsx'), 'utf-8'));

const { render } = (await import(pathToFileURL(serverEntry).href)) as { render: (url: string) => Promise<string> };

await prerenderSite({
  clientDir,
  baseUrl: BASE_URL,
  defaultMeta: DEFAULT_META,
  routes,
  render,
  resolveMeta: (path) => {
    const match = path.match(/^\/posts\/(.+)$/);
    return match ? postMeta.get(match[1]) : undefined;
  },
});

async function inlineCriticalCss(): Promise<void> {
  const beasties = new Beasties({ path: clientDir, publicPath: '/', preload: 'media', inlineFonts: true });
  const files = await readdir(clientDir, { recursive: true });
  const pages = files.filter((file) => basename(file) === 'index.html');

  for (const page of pages) {
    const target = join(clientDir, page);
    const html = await readFile(target, 'utf-8');

    await writeFile(target, await beasties.process(html), 'utf-8');
  }
}

await inlineCriticalCss();
