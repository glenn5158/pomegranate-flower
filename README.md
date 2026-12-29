# 石家庄石榴花知识产权服务有限公司 · 官网

专注 **商标** 与 **版权** 的本地知识产权服务官网。视觉采用新中式编辑风格：石榴红 × 宣纸米白 × 墨色，暖金点缀；首页主视觉是一枚由代码生成的原创石榴剖面（六间果室、一百一十四粒果籽），全部资源本地化，不依赖外部图片或字体 CDN。

## 当前版本内容

| 页面 | 路径 | 内容 |
| --- | --- | --- |
| 首页 | `/` | 品牌主张、三大痛点、商标与版权核心服务、商标注册六步流程、为什么是石榴花、办理指南、常见问题、咨询引导 |
| 商标与版权服务 | `/services/` | 商标：检索与注册申请、变更续展转让许可、驳回复审/异议答辩/无效宣告、商标监测与保护；版权：作品著作权登记、计算机软件著作权登记、版权后续服务与保护咨询 |
| 办理指南 | `/guides/` | 注册前五件事、申请材料清单、商标驳回应对（含 15 日复审期限提示）、注册后管理、版权登记类型与软件著作权材料说明、常见问题 |
| 关于我们 | `/about/` | 品牌故事、我们怎么做事、公司基本信息 |
| 联系我们 | `/contact/` | 电话、顾问微信（含扫码二维码）、电子邮箱三个渠道 + 在线咨询表单 |
| 404 | `/404.html` | 自定义页面 |

此外已内置 favicon、`robots.txt`、社交分享图 `public/og.png`、基础 SEO 元信息、Organization / FAQPage 结构化数据、移动端抽屉导航、服务目录滚动高亮、常见问题手风琴、咨询表单校验与反馈。

## 技术栈

- **Astro 6**（纯静态输出，零前端框架运行时）
- **原生 CSS** 设计系统（`src/styles/global.css`）
- **Fontsource 自托管字体**：Noto Serif SC、Noto Sans SC、Cormorant Garamond
- 少量原生 JavaScript 处理移动菜单、服务目录/TOC 高亮、表单交互
- 访问统计、地图等第三方能力未接入；顾问微信二维码已本地化保存在 `public/wechat-qr.png`，不依赖第三方链接

## 本地运行

环境要求：Node.js ≥ 22.12（已在 v22.22.0 验证）、pnpm 10。

```bash
pnpm install
pnpm dev       # 本地预览 http://localhost:4321
pnpm check     # Astro / TypeScript 检查
pnpm build     # 构建到 dist/
pnpm preview   # 预览构建产物
```

`dist/` 是纯静态文件，可直接部署到任意静态托管或国内服务器。

## 部署到 GitHub Pages（已配置）

仓库已内置 GitHub Actions 工作流 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)，推送到 `main` 或手动触发后自动构建并部署到 GitHub Pages。

- GitHub Pages 默认地址：https://glenn5158.github.io/pomegranate-flower/
- 自定义域名：**https://www.shanliye.cn/**（完成下方 DNS 与 Pages 设置后生效）

### 绑定 www.shanliye.cn

1. **先在 GitHub 绑定，再改网站解析。** 建议先按[官方说明](https://docs.github.com/zh/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)通过 TXT 记录验证 `shanliye.cn` 的所有权。然后打开[仓库 Settings → Pages](https://github.com/glenn5158/pomegranate-flower/settings/pages)，在 **Custom domain** 填入 `www.shanliye.cn`（不带协议或路径）并保存。这样可以降低域名被其他仓库占用的风险。

2. **配置阿里云 DNS**。`www` 只需一条 CNAME，记录值不带仓库名。若希望 `shanliye.cn` 也能自动跳到 `www.shanliye.cn`，再添加下方四条 `@` 记录：

   | 主机记录 | 类型 | 记录值 |
   | --- | --- | --- |
   | `www` | CNAME | `glenn5158.github.io` |
   | `@` | A | `185.199.108.153` |
   | `@` | A | `185.199.109.153` |
   | `@` | A | `185.199.110.153` |
   | `@` | A | `185.199.111.153` |

   不要添加通配符 `*` 记录。DNS 校验通过且证书就绪后，在 Pages 勾选 **Enforce HTTPS**。详见 [GitHub Pages 自定义域名说明](https://docs.github.com/zh/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)。

3. 保存域名后，在 [Actions → Deploy to GitHub Pages](https://github.com/glenn5158/pomegranate-flower/actions/workflows/deploy.yml) 点击 **Run workflow** 重新部署。若首次构建时 HTTPS 尚不可用，开启后再运行一次，确保 SEO 地址使用 HTTPS。工作流将 `actions/configure-pages` 的 `base_url` 传给 `PUBLIC_SITE_URL`，不需要手工维护地址变量：
   - 绑定自定义域名后：地址为 `https://www.shanliye.cn` → Astro `base` 自动为 `/`；
   - 未绑定前：地址为 `https://glenn5158.github.io/pomegranate-flower` → `base` 自动为 `/pomegranate-flower/`。

   线上访问后应确认 canonical、`og:image`、sitemap、导航和所有静态资源均已切换为 `https://www.shanliye.cn/...`。

说明：

- 工作流部署（GitHub Actions）时 GitHub 会从 **Settings → Pages** 读取自定义域名，不读取仓库里的 CNAME 文件，因此不需要手动创建 `public/CNAME`。
- 工作流从仓库 **Settings → Secrets and variables → Actions → Variables** 读取可选的 `PUBLIC_FORM_ENDPOINT`（表单接口）；如果之前建过 `PUBLIC_SITE_URL` 变量，可删除，站点地址现在由 Pages 自动提供。
- 已包含 `public/.nojekyll`，避免下划线开头的 `_astro` 资源被 Jekyll 忽略。
- GitHub Pages 只能托管静态文件：在线表单仍然需要外部接口（或暂时保留为复制摘要模式）；中国大陆访问 `github.io` 的稳定性和速度可能一般，绑定自定义域名也不会改变 GitHub 的海外托管线路。正式面向本地客户仍建议使用国内静态托管 + 备案域名。

## 上线前必须完成的事项

### 1. 核对联系方式与补充备案号

当前 [`src/config/site.ts`](src/config/site.ts) 已配置：

```ts
contact: {
  phone: '153 5057 7587',             // 自动生成 tel: 拨打链接
  wechat: '',                          // 微信号文字（选填，当前仅展示二维码）
  wechatQr: '/wechat-qr.png',          // 顾问微信二维码（来源：公司提供的宣传页面）
  email: 'shusongsun62@gmail.com',     // 自动生成 mailto: 邮件链接
  address: '',                         // 办公地址（选填，填写后在页脚展示）
},
icp: '',                               // 例如 冀ICP备XXXXXXXX号-1；留空则页脚不显示
```

- 电话与邮箱会同时展示在**联系我们页、页脚和移动端菜单**；微信二维码展示在**联系我们页与页脚**，移动端菜单提供“扫码添加顾问微信”入口跳转到联系页。
- 如果希望网页上同时显示微信号文字，把 `wechat` 填上即可；`public/wechat-qr.png` 可替换为最新二维码。
- 仍需按实际情况补充：`address`（办公地址）、`icp`（ICP 备案号，备案完成后填写）。

### 2. 接入在线咨询表单

当前表单已完成前端校验、提交中/成功/失败状态与接口对接代码，但**默认没有配置接收地址**，因此提交后不会发送数据，而是把咨询内容整理成文本供复制，再通过电话/微信/邮箱发送。

要真正收件，在构建时设置 `PUBLIC_FORM_ENDPOINT`（见 `.env.example`），指向一个接收 `POST`、`Content-Type: application/json` 的 HTTPS 接口即可。可选方案：

- **自建轻量接口（推荐）**：云函数 / Serverless 或一个小型 Node 服务，接收表单后校验、去重/防刷，并通过邮件或企业微信通知；需要留存线索时再写入数据库或表格。不需要复杂的管理后台也可以先用。
- **第三方表单服务**：接入表单服务的 HTTPS 地址，上线快、免运维，但需评估国内访问稳定性、免费额度、邮件到达率与数据存放位置。
- **不接后台**：直接隐藏表单，只保留电话、微信二维码、邮箱（或把提交按钮改为 `mailto:` 打开邮件客户端）；零运维，但失去网页内留资的便利。

请求体：

```json
{
  "name": "称呼",
  "phone": "联系电话",
  "topic": "咨询方向",
  "message": "具体情况",
  "consent": true,
  "source": "website",
  "submittedAt": "ISO 时间"
}
```

前端把任意 2xx 视为成功并重置表单。接口侧仍需自行处理防刷、留存期限与隐私合规；正式上线建议补充独立的《隐私政策》页面，并在表单同意项中链接过去。

### 3. 配置公开地址（SEO 与子路径）

构建时设置 `PUBLIC_SITE_URL`（站点完整公开地址），将自动：

- 按地址中的路径设置部署前缀：`https://www.shanliye.cn` → 根路径 `/`；`https://user.github.io/repo` → 子路径 `/repo/`；
- 输出每页 `<link rel="canonical">` 与 `og:url`；
- 生成 `dist/sitemap.xml`；
- 向 `dist/robots.txt` 追加 `Sitemap:` 地址。

未设置时不会生成 sitemap，也不会输出 canonical，避免把 localhost 写入页面；本地 `pnpm dev` / `pnpm build` 默认使用根路径。

PowerShell 示例：

```powershell
$env:PUBLIC_SITE_URL = 'https://www.shanliye.cn'
# 可选：将示例地址替换为实际表单接口后再启用
# $env:PUBLIC_FORM_ENDPOINT = 'https://api.example.com/consult'
pnpm build
```

也可以复制 `.env.example` 为 `.env` 填写（`.env` 已被 git 忽略）。需要做的其它上线动作还包括：域名解析与服务器托管、中国大陆服务器所需的 ICP 备案、HTTPS 证书，以及可选的百度搜索资源平台/统计工具接入。

### 4. 核实文案的真实性与准确性

当前版本**没有编造**成立年限、团队人数、服务客户数、成功率、代理资质、真实案例或荣誉；如果希望增加这些信任内容，请提供真实资料后再加。上线前建议确认：

- 公司简介、服务范围、以及文案中的服务承诺（如“关键节点主动同步”“收费构成签约前说明”等）与实际经营一致；
- 法规与时限内容（商标有效期 10 年、期满前 12 个月续展 + 6 个月宽展期、驳回复审 15 日、初审公告 3 个月异议期、连续三年不使用撤销、著作权自创作完成自动产生、自愿登记等）按现行法规整理，属于一般性科普，不构成法律意见；建议由执业人员按最新法规及国家知识产权局、中国版权保护中心要求复核；
- 页面中的“适合这样的你”、流程周期等表述可根据实际主营业务重点继续调整。

## 内容修改指引

| 想改什么 | 改哪里 |
| --- | --- |
| 电话 / 微信 / 邮箱 / 地址 / ICP 备案号 | `src/config/site.ts` |
| 首页各版块文案、服务卡片、流程步骤、品牌原则 | `src/pages/index.astro` 顶部数据数组与模板 |
| 商标与版权服务项目、说明、提示 | `src/pages/services.astro` 顶部 `trademarkServices` / `copyrightServices` |
| 办理指南长文 | `src/pages/guides.astro` 顶部数据数组与正文 |
| 常见问题问答（首页与指南页共用，并同步到 FAQ 结构化数据） | `src/data/faqs.ts` |
| 关于我们、公司信息、品牌海报文字 | `src/pages/about.astro` |
| 联系方式提示、表单选项与提交逻辑 | `src/pages/contact.astro` |
| 品牌色、字体、按钮、通用版式 | `src/styles/global.css` |
| 品牌标志 / 石榴主视觉 | `src/components/Logo.astro`、`src/components/PomegranateArt.astro` |
| 页头 / 页脚 / 页面首屏 / 行动引导 / 常见问题组件 | `src/components/` |
| 社交分享图 | 替换 `public/og.png`（建议 1200×630） |

## 目录结构

```text
.
├─ .github/workflows/deploy.yml   # GitHub Pages 自动部署
├─ public/
│  ├─ .nojekyll
│  ├─ favicon.svg
│  ├─ og.png
│  ├─ robots.txt
│  └─ wechat-qr.png
├─ scripts/
│  └─ postbuild.mjs        # 配置域名后生成 sitemap、更新 robots
├─ src/
│  ├─ components/          # Logo、Icon、Header、Footer、PomegranateArt、PageHero、FaqList、CtaBand
│  ├─ config/site.ts       # 站点与联系方式配置
│  ├─ data/faqs.ts
│  ├─ layouts/BaseLayout.astro
│  ├─ pages/               # index / services / guides / about / contact / 404
│  └─ styles/global.css    # 设计令牌与通用样式
├─ astro.config.mjs
├─ package.json
└─ .env.example
```

## 设计与实现备注

- **色板**：石榴红 `#ae2833`（深 `#7f1824`）、宣纸米白 `#f8f2e8` / `#fcf8f1`、墨色 `#241a17`、暖金 `#e3c28d`。
- **字体**：标题 Noto Serif SC，正文 Noto Sans SC，英文点缀与数字 Cormorant Garamond，均通过 Fontsource 打包到本地。
- **无障碍**：语义化标题层级、跳转主内容链接、键盘可操作的导航与手风琴、表单显式 label、焦点样式、`prefers-reduced-motion` 降级；文字颜色对比度已做过程序化检查。
- **兼容性**：面向现代浏览器（Chrome / Edge / Safari / Firefox 近两年版本）。`text-wrap: balance`、`translate` 动画等增强特性在旧浏览器中会自然降级。
- **性能**：静态 HTML + 少量内置脚本；图片只有分享图与 SVG，字体按 unicode-range 分片按需加载。后续增加真实照片时建议使用 WebP/AVIF 并开启懒加载。
