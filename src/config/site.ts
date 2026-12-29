/**
 * 站点信息集中配置。
 * 正式上线前，请重点核对 `contact` 与 `icp` 字段。
 */

/**
 * 站点部署路径：
 * - 根路径部署 / 绑定独立域名：`/`
 * - GitHub Pages 项目页：`/pomegranate-flower/`
 * 由 astro.config.mjs 根据 PUBLIC_SITE_URL 的路径自动推导。
 */
const rawBase = import.meta.env.BASE_URL || '/';
export const basePath = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

/** 给站内绝对路径加上部署前缀；外链、tel:/mailto:、纯锚点原样返回。 */
export function withBase(path: string): string {
  if (!path) return basePath;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  return clean ? `${basePath}${clean}` : basePath;
}

/** 去掉部署前缀，得到站内逻辑路径（用于导航高亮、canonical 等）。 */
export function stripBase(pathname: string): string {
  const path = basePath === '/' ? pathname : pathname.startsWith(basePath) ? pathname.slice(basePath.length - 1) : pathname;
  return path.startsWith('/') ? path : `/${path}`;
}

export const site = {
  name: '石家庄石榴花知识产权服务有限公司',
  shortName: '山力叶知识产权',
  brandMark: '山力叶知识产权',
  englishName: 'Pomegranate Flower Intellectual Property',
  city: '河北 · 石家庄',
  tagline: '商标 · 版权',
  description:
    '石家庄石榴花知识产权服务有限公司，专注商标与版权服务。提供商标检索与注册申请、变更续展、转让许可、驳回复审、异议答辩、商标监测，以及作品著作权登记、计算机软件著作权登记等服务。',
  url: (import.meta.env.PUBLIC_SITE_URL || '').replace(/\/+$/, ''),

  /**
   * 联系方式。
   * - phone：自动生成 tel: 拨打链接
   * - wechat：微信号文字（选填）；wechatQr：顾问微信二维码图片路径
   * - email：自动生成 mailto: 邮件链接
   * - address：办公地址（选填，填写后在页脚展示）
   */
  contact: {
    phone: '153 5057 7587',
    wechat: '',
    wechatQr: '/wechat-qr.png',
    email: 'shusongsun62@gmail.com',
    address: '',
  },

  /** 例如：冀ICP备XXXXXXXX号-1（留空则不在页脚展示） */
  icp: '',

  /**
   * 咨询表单接收地址：飞书群自定义机器人 webhook（POST JSON）。
   * 优先读取 PUBLIC_FORM_ENDPOINT（本地 .env 或 GitHub 仓库变量），
   * 未配置时回落到默认 webhook，避免部署后表单静默退化为演示模式。
   */
  formEndpoint:
    import.meta.env.PUBLIC_FORM_ENDPOINT ||
    'https://open.feishu.cn/open-apis/bot/v2/hook/7eb29b80-9dec-4816-96c8-ecbf3d4aef9c',
} as const;

export type NavItem = {
  label: string;
  href: string;
  match?: string;
};

export const navItems: NavItem[] = [
  { label: '首页', href: withBase('/'), match: '/' },
  { label: '商标与版权服务', href: withBase('/services/'), match: '/services' },
  { label: '办理指南', href: withBase('/guides/'), match: '/guides' },
  { label: '关于我们', href: withBase('/about/'), match: '/about' },
  { label: '联系我们', href: withBase('/contact/'), match: '/contact' },
];

export const telHref = () => {
  const raw = site.contact.phone.trim();
  if (!raw) return '';
  return `tel:${raw.replace(/[^\d+]/g, '')}`;
};

export const mailHref = () => {
  const raw = site.contact.email.trim();
  return raw ? `mailto:${raw}` : '';
};

/** 联系方式占位文案（仅当真实信息未填写时使用） */
export const placeholders = {
  phone: '电话待补充',
  wechat: '微信号待补充',
  email: '邮箱待补充',
  address: '办公地址待补充',
} as const;
