import { extractRoutePaths, prerenderSite, type SiteMeta } from '@cutting/devtools/prerender.ts';
import { readFile } from 'fs/promises';
import { dirname, join } from 'path';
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
