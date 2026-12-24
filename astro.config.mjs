import { defineConfig } from 'astro/config';
import { readEnv } from './scripts/env.mjs';

// 生产环境请通过环境变量 PUBLIC_SITE_URL（或 .env）指定站点的完整公开地址：
// - 独立域名：https://www.example.com         → 部署在根路径 /
// - GitHub Pages 项目页：https://user.github.io/repo → 自动部署到 /repo/ 子路径
// 未指定时不输出 canonical / sitemap，本地开发仍使用根路径。
const publicUrl = readEnv('PUBLIC_SITE_URL').trim();
let site;
let base = '/';

if (publicUrl) {
  try {
    const parsed = new URL(publicUrl);
    site = parsed.origin;
    base = parsed.pathname.endsWith('/') ? parsed.pathname : `${parsed.pathname}/`;
  } catch {
    console.warn(`[astro.config] PUBLIC_SITE_URL 不是合法的 URL，已忽略：${publicUrl}`);
  }
}

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: {
    enabled: false,
  },
  build: {
    format: 'directory',
  },
});
