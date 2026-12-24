/**
 * 构建后处理：
 * - 设置了 PUBLIC_SITE_URL 时，生成 dist/sitemap.xml，并把 Sitemap 地址写入 robots.txt；
 * - 未设置时直接跳过，方便本地预览，也避免输出错误的线上地址。
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { readEnv } from './env.mjs';

const raw = readEnv('PUBLIC_SITE_URL').trim();

if (!raw) {
  console.log('[postbuild] 未设置 PUBLIC_SITE_URL，跳过 sitemap.xml；正式构建时请指定官网域名。');
  process.exit(0);
}

let origin;
try {
  const parsed = new URL(raw);
  if (!/^https?:$/.test(parsed.protocol)) throw new Error('protocol');
  origin = parsed.origin + parsed.pathname.replace(/\/+$/, '');
} catch {
  console.error('[postbuild] PUBLIC_SITE_URL 不是合法的 http(s) 地址：', raw);
  process.exit(1);
}

const routes = ['/', '/services/', '/guides/', '/about/', '/contact/'];
const today = new Date().toISOString().slice(0, 10);
const dist = path.resolve('dist');

const urls = routes
  .map((route) => {
    const loc = `${origin}${route}`;
    const priority = route === '/' ? '1.0' : route === '/services/' ? '0.9' : '0.7';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
await writeFile(path.join(dist, 'sitemap.xml'), xml, 'utf8');

const robotsPath = path.join(dist, 'robots.txt');
let robots = await readFile(robotsPath, 'utf8');
if (!robots.includes('Sitemap:')) {
  robots = `${robots.trimEnd()}\n\nSitemap: ${origin}/sitemap.xml\n`;
  await writeFile(robotsPath, robots, 'utf8');
}

console.log(`[postbuild] 已生成 sitemap.xml（${routes.length} 个页面），并更新 robots.txt。`);
