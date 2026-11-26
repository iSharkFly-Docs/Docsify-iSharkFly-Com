# docsify 中文文档

docsify.isharkfly.com 站点源码。站点使用 [VitePress](https://vitepress.dev/) 构建，部署到 Cloudflare Workers Static Assets，项目结构与 Angular-iSharkFly-Com 保持一致。

- 中文（默认）：`/<路径>`
- 英文原文：`/en/<路径>`

## 目录结构

```
├── src/                     英文原文（来自 docsify v5.1.0 的 docs/，不要手动修改）
│   └── public/              静态资源（_media/、_images/）
├── i18n/
│   ├── zh/                  中文译文，与 src/ 路径一一对应
│   └── TRANSLATION-GUIDE.md 翻译规范
├── scripts/
│   ├── import-docsify.mjs   从 docsify 仓库导入英文原文和侧边栏（nav.json）
│   ├── nav.json             侧边栏（英文），由 import-docsify.mjs 生成
│   ├── generate.mjs         生成 .vitepress/generated/site.json
│   └── sync-zh.mjs          组装 site/：中文放在根路径，英文放在 site/en/
├── site/                    构建时生成（git 忽略）
├── .vitepress/
│   ├── config.mts           VitePress 配置
│   └── theme/               主题：语言切换、未翻译提示
├── wrangler.jsonc           Cloudflare 部署配置
└── Jenkinsfile              CI：构建并部署到 Cloudflare
```

## 本地开发

文档工具链安装在 `.vitepress/node_modules`（与 Jenkins 一致）：

```bash
npm install --prefix .vitepress --no-save --no-package-lock vitepress@1.6.3 vue@3.5.13 wrangler@4.164.0

node scripts/generate.mjs
node scripts/sync-zh.mjs
node .vitepress/node_modules/vitepress/bin/vitepress.js dev .     # 本地预览
node .vitepress/node_modules/vitepress/bin/vitepress.js build .   # 构建到 .vitepress/dist
```

修改 `src/` 或 `i18n/zh/` 后需要重新运行 `sync-zh.mjs`。

> Windows 下请在盘符为大写的路径中运行（例如 `D:\WorkDir\...`），否则 VitePress 构建会报 `Cannot read properties of undefined (reading 'imports')`。

## 更新英文原文

```bash
git clone --depth 1 --branch v5.1.0 https://github.com/docsifyjs/docsify.git /tmp/docsify
node scripts/import-docsify.mjs /tmp/docsify
```

导入时会把 docsify 特有的语法转换为 VitePress 语法：`?>` / `!>` 转为 `::: tip` / `::: warning`，单行的 `> [!TIP] 文字` 拆成 VitePress 支持的提示块格式，标题后的 `:id=xxx` 转为 `{#xxx}`，`xxx.md?id=yyy` 链接转为 `/xxx#yyy`，`':include'` 嵌入改为内联内容、代码块或 `<iframe>`，依赖 docsify 运行时的 `<script>` / `<style>` 演示会被移除。

## 部署

Jenkins 多分支流水线（见 `Jenkinsfile`）：

- `main` 分支：部署到 Worker `docsify-isharkfly-com`
- Tag：部署到 `production` 环境
- 其他分支 / PR：上传 Preview 版本
