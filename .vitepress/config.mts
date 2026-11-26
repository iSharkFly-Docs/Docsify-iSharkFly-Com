import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type DefaultTheme, type LocaleConfig } from 'vitepress';

type GeneratedLocale = {
  label: string;
  base: string;
  sidebar: DefaultTheme.SidebarMulti;
};

const siteFile = path.join(path.dirname(fileURLToPath(import.meta.url)), 'generated', 'site.json');
if (!fs.existsSync(siteFile))
  throw new Error('Run "node scripts/generate.mjs" first. The file .vitepress/generated/site.json is missing.');
const site: { locales: Record<string, GeneratedLocale> } = JSON.parse(fs.readFileSync(siteFile, 'utf8'));
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const englishSrcDir = path.join(rootDir, 'src');

const EN_PREFIX = '/en';

// Sidebar text (groups and pages) shown on the Chinese site; English text comes from scripts/nav.json.
const zhSidebarText: Record<string, string> = {
  'Getting started': '入门',
  'Quick start': '快速开始',
  'Adding pages': '添加页面',
  'Cover page': '封面',
  'Custom navbar': '定制导航栏',
  'Customization': '定制化',
  'Configuration': '配置项',
  'Themes': '主题',
  'List of Plugins': '插件列表',
  'Write a Plugin': '开发插件',
  'Markdown configuration': 'Markdown 配置',
  'Language highlighting': '代码高亮',
  'Emoji': 'Emoji',
  'Guide': '指南',
  'Deploy': '部署',
  'Helpers': '文档助手',
  'Vue compatibility': '兼容 Vue',
  'CDN': 'CDN',
  'Offline Mode (PWA)': '离线模式（PWA）',
  'Embed Files': '文件嵌入',
  'UI Kit': 'UI 组件库',
  'Upgrading': '升级',
  'v4 to v5': '从 v4 升级到 v5',
  'Awesome docsify': 'Awesome docsify',
  'Changelog': '更新日志',
};

function enLink(link: string) {
  return link.startsWith('/') ? EN_PREFIX + link : link;
}

function mapSidebar(
  sidebar: DefaultTheme.SidebarMulti,
  mapLink: (link: string) => string,
  mapText: (text: string) => string,
): DefaultTheme.SidebarMulti {
  const mapItems = (items: DefaultTheme.SidebarItem[]): DefaultTheme.SidebarItem[] => items.map(item => ({
    ...item,
    text: mapText(item.text ?? ''),
    ...(item.items ? { items: mapItems(item.items) } : {}),
    ...(item.link ? { link: mapLink(item.link) } : {}),
  }));
  return Object.fromEntries(Object.entries(sidebar).map(([key, value]) => [
    mapLink(key),
    Array.isArray(value) ? mapItems(value) : { ...value, base: mapLink(value.base), items: mapItems(value.items) },
  ]));
}

const zhThemeText: DefaultTheme.Config = {
  outline: { level: [2, 3], label: '本页目录' },
  docFooter: { prev: '上一页', next: '下一页' },
  darkModeSwitchLabel: '外观',
  lightModeSwitchTitle: '切换到浅色模式',
  darkModeSwitchTitle: '切换到深色模式',
  sidebarMenuLabel: '菜单',
  returnToTopLabel: '回到顶部',
  langMenuLabel: '切换语言',
  skipToContentLabel: '跳到正文',
  notFound: {
    title: '页面未找到',
    quote: '你要找的页面不存在，或者已经被移动。',
    linkLabel: '返回首页',
    linkText: '返回首页',
  },
  footer: {
    message: '基于 MIT 许可证发布。',
    copyright: 'Copyright © docsify',
  },
};

const zhSearchText = {
  button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
  modal: {
    displayDetails: '显示详细列表',
    resetButtonTitle: '清除查询',
    backButtonTitle: '关闭搜索',
    noResultsText: '没有找到结果',
    footer: {
      selectText: '选择',
      selectKeyAriaLabel: '回车',
      navigateText: '切换',
      navigateUpKeyAriaLabel: '向上',
      navigateDownKeyAriaLabel: '向下',
      closeText: '关闭',
      closeKeyAriaLabel: 'Esc',
    },
  },
};

const zhLocales: LocaleConfig<DefaultTheme.Config> = {};
const enLocales: LocaleConfig<DefaultTheme.Config> = {};

for (const [key, locale] of Object.entries(site.locales)) {
  zhLocales[key] = {
    label: `简体中文`,
    lang: 'zh-CN',
    link: locale.base,
    title: 'docsify',
    description: `docsify 中文文档`,
    themeConfig: {
      ...zhThemeText,
      nav: [
        { text: '指南', link: `${locale.base}quickstart`, activeMatch: `^${locale.base}(?!configuration|themes|plugins|write-a-plugin)` },
        { text: '配置项', link: `${locale.base}configuration`, activeMatch: `^${locale.base}(configuration|themes)` },
        { text: '插件', link: `${locale.base}plugins`, activeMatch: `^${locale.base}(plugins|write-a-plugin)` },
      ],
      sidebar: mapSidebar(locale.sidebar, link => link, text => zhSidebarText[text] ?? text),
    },
  };

  const enBase = enLink(locale.base);
  enLocales[key === 'root' ? 'en' : `en/${key}`] = {
    label: `English`,
    lang: 'en-US',
    link: enBase,
    title: 'docsify',
    description: `docsify documentation`,
    themeConfig: {
      nav: [
        { text: 'Guide', link: `${enBase}quickstart`, activeMatch: `^${enBase}(?!configuration|themes|plugins|write-a-plugin)` },
        { text: 'Configuration', link: `${enBase}configuration`, activeMatch: `^${enBase}(configuration|themes)` },
        { text: 'Plugins', link: `${enBase}plugins`, activeMatch: `^${enBase}(plugins|write-a-plugin)` },
      ],
      sidebar: mapSidebar(locale.sidebar, enLink, text => text),
    },
  };
}

const locales: LocaleConfig<DefaultTheme.Config> = { ...zhLocales };
for (const key of Object.keys(enLocales).sort((a, b) => b.length - a.length))
  locales[key] = enLocales[key];

function listPages(dir: string, rel = ''): string[] {
  if (!fs.existsSync(dir))
    return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const entryRel = rel + entry.name;
    if (entry.isDirectory()) {
      if (!rel && (['zh', 'en', 'public'].includes(entry.name) || site.locales[entry.name]))
        return [];
      return listPages(path.join(dir, entry.name), `${entryRel}/`);
    }
    return entry.name.endsWith('.md') ? [entryRel] : [];
  });
}

const pagesByLanguage = Object.fromEntries(Object.keys(site.locales).map(key => [
  key,
  listPages(key === 'root' ? englishSrcDir : path.join(englishSrcDir, key)),
]));

export default defineConfig({
  srcDir: 'site',
  // public/_media 中的 .md 是嵌入示例文件，不作为页面构建
  srcExclude: ['public/**'],
  lang: 'zh-CN',
  title: 'docsify',
  description: 'docsify 中文文档',
  cleanUrls: true,
  lastUpdated: false,
  ignoreDeadLinks: true,
  locales,
  head: [
    ['link', { rel: 'icon', href: '/_media/favicon.ico' }],
    ['meta', { name: 'google-site-verification', content: '6t0LoIeFksrjF4c9sqUEsVXiQNxLp2hgoqo0KryT-sE' }],
    // Google Tag Manager
    ['script', {}, `(function (w, d, s, l, i) {
        w[l] = w[l] || [];
        w[l].push({
            'gtm.start':
                new Date().getTime(), event: 'gtm.js'
        });
        var f = d.getElementsByTagName(s)[0],
            j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
        j.async = true;
        j.src =
            'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
        f.parentNode.insertBefore(j, f);
    })(window, document, 'script', 'dataLayer', 'GTM-W3NL9V');`],
    // End Google Tag Manager
  ],
  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
    config: md => {
      const defaultCodeInline = md.renderer.rules.code_inline!;
      md.renderer.rules.code_inline = (tokens, idx, options, env, self) =>
        defaultCodeInline(tokens, idx, options, env, self).replace(/^<code/, '<code v-pre');
      const defaultText = md.renderer.rules.text!;
      md.renderer.rules.text = (tokens, idx, options, env, self) =>
        defaultText(tokens, idx, options, env, self).replace(/\{\{/g, '&#123;&#123;').replace(/\}\}/g, '&#125;&#125;');
    },
  },
  themeConfig: {
    logo: '/_media/icon.svg',
    search: {
      provider: 'local',
      options: {
        locales: Object.fromEntries(Object.keys(zhLocales).map(key => [key, { translations: zhSearchText }])),
      },
    },
    outline: { level: [2, 3] },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/docsifyjs/docsify' },
    ],
    editLink: undefined,
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © docsify',
    },
    languageSwitcher: {
      enPrefix: EN_PREFIX,
      pages: pagesByLanguage,
    },
  } as DefaultTheme.Config,
  vite: {
    build: { chunkSizeWarningLimit: 4096 },
    plugins: [
      {
        // 文档工具链只安装在 .vitepress/node_modules，项目根目录没有 node_modules。
        // SSR 构建时 site/*.md 会 import "vue" 和 "vue/server-renderer"，Vite 从 site/ 向上查找
        // 解析不到（Jenkins 上报 "Rollup failed to resolve import"；本地若上级目录恰好有
        // node_modules 则不会暴露）。SSR 产物在 .vitepress/.temp/ 中由 Node 运行，能从
        // .vitepress/node_modules 加载这些包，所以 SSR 时直接标为 external。
        // 浏览器端构建不受影响：VitePress 已为 "vue" 配置了指向自身依赖的别名。
        name: 'docs-tools-ssr-externals',
        enforce: 'pre',
        resolveId(id, _importer, options) {
          if (options?.ssr && /^(vue|@vue\/[^/]+)(\/.*)?$/.test(id))
            return { id, external: true };
        },
      },
    ],
    resolve: {
      alias: [
        {
          find: /^.*\/VPNavBarTranslations\.vue$/,
          replacement: fileURLToPath(new URL('./theme/components/NavBarLanguageSwitcher.vue', import.meta.url)),
        },
        {
          find: /^.*\/VPNavScreenTranslations\.vue$/,
          replacement: fileURLToPath(new URL('./theme/components/NavScreenLanguageSwitcher.vue', import.meta.url)),
        },
      ],
    },
  },
});
