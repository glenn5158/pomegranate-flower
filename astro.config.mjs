import { defineConfig } from 'astro/config';
import { readEnv } from './scripts/env.mjs';

// 生产环境请通过环境变量 PUBLIC_SITE_URL（或 .env）指定正式域名，例如 https://www.example.com。
// 未指定时不输出 canonical / sitemap，避免把本地地址写进线上页面。
const site = readEnv('PUBLIC_SITE_URL') || undefined;

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: {
    enabled: false,
  },
  build: {
    format: 'directory',
  },
});
