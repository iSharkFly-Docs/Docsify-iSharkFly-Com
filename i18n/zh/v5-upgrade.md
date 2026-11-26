# 从 v4 升级到 v5

把 docsify v4 网站升级到 v5，主要改动是更新 CDN 地址和主题文件。配置项（Configuration）基本保持不变，因此升级过程相当简单。

## 开始之前

一些较早的 docsify 网站可能使用没有锁定版本的地址，例如：

```html
<script src="//cdn.jsdelivr.net/npm/docsify/lib/docsify.min.js"></script>
```

如果你的网站使用的地址中没有 `@4` 或具体版本号，也按照下面相同的步骤操作。你需要同时更新版本标识和路径结构。

## 分步说明

### 1. 更新主题 CSS

**把主题（v4）：**

```html
<link
  rel="stylesheet"
  href="//cdn.jsdelivr.net/npm/docsify@4/lib/themes/vue.css"
/>
<!-- 或者，如果你使用的是未指定版本的地址： -->
<link
  rel="stylesheet"
  href="//cdn.jsdelivr.net/npm/docsify/lib/themes/vue.css"
/>
```

**替换为（v5）：**

```html
<!-- 核心主题 -->
<link
  rel="stylesheet"
  href="//cdn.jsdelivr.net/npm/docsify@5/dist/themes/core.min.css"
/>
<!-- 可选：深色模式支持 -->
<link
  rel="stylesheet"
  href="//cdn.jsdelivr.net/npm/docsify@5/dist/themes/addons/core-dark.min.css"
  media="(prefers-color-scheme: dark)"
/>
```

**注意**：如果你之前使用的是其他 v4 主题（buble、dark、pure），v5 的核心主题会取代它们；如果你更喜欢 Vue 和 Dark 主题，它们仍以附加组件（Add-on）的形式提供。

详情请参阅[主题](/themes)。

### 2. 添加可选的 body 类（用于样式）

**更新 body 开始标签：**

```html
<body class="sidebar-chevron-right"></body>
```

这会在侧边栏（Sidebar）中添加一个箭头指示符。如果不需要，可以省略这一步。

详情请参阅[主题类](/themes#classes)。

### 3. 更新 docsify 主脚本

**把：**

```html
<script src="https://cdn.jsdelivr.net/npm/docsify@4/lib/docsify.min.js"></script>
<!-- 或者，如果你使用的是未指定版本的地址： -->
<script src="//cdn.jsdelivr.net/npm/docsify/lib/docsify.min.js"></script>
```

**改为：**

```html
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/docsify.min.js"></script>
```

### 4. 更新插件地址

**搜索插件：**

```html
<!-- v4 -->
<script src="https://cdn.jsdelivr.net/npm/docsify@4/lib/plugins/search.js"></script>
<!-- 或者未指定版本： -->
<script src="//cdn.jsdelivr.net/npm/docsify/lib/plugins/search.js"></script>

<!-- v5 -->
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/plugins/search.min.js"></script>
```

**图片缩放插件：**

```html
<!-- v4 -->
<script src="https://cdn.jsdelivr.net/npm/docsify@4/lib/plugins/zoom-image.min.js"></script>
<!-- 或者未指定版本： -->
<script src="//cdn.jsdelivr.net/npm/docsify/lib/plugins/zoom-image.min.js"></script>

<!-- v5 -->
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/plugins/zoom-image.min.js"></script>
```

**注意**：如果你还使用了其他 docsify 插件（Plugin），例如 emoji、external-script、front-matter 等，也需要按照同样的规则更新它们的地址：

- 把 `/lib/plugins/` 改为 `/dist/plugins/`
- 把版本从 `@4`（或未指定版本）改为 `@5`
- 示例：`//cdn.jsdelivr.net/npm/docsify/lib/plugins/emoji.min.js` 改为 `//cdn.jsdelivr.net/npm/docsify@5/dist/plugins/emoji.min.js`

#### 插件作者

如果你编写的自定义插件用到了 `window.Docsify.dom.toggleClass`，请注意这个辅助函数在 v5 中已被移除，请改用原生的 `Element.classList` API。

示例：

```js
// v4
window.Docsify.dom.toggleClass(element, 'className');

// v5
element.classList.toggle('className');
```

```js
// v4
window.Docsify.dom.toggleClass(element, 'action', 'className');

// v5
element.classList.action('className');
```

```js
// v4
window.Docsify.dom.toggleClass(element, isDark ? 'add' : 'remove', 'dark');

// v5
element.classList[isDark ? 'add' : 'remove']('dark');
```

## 主要差异汇总

- **CDN 路径**：从 `/lib/` 改为 `/dist/`
- **版本**：从 `@4` 更新为 `@5`
- **主题**：v5 使用核心主题（另有可选的附加组件）

## 其他说明

- `window.$docsify` 中的配置保持不变
- 所有 Markdown 内容都无需改动
- 对大多数网站来说，这次升级不会造成破坏（不过不再支持 Internet Explorer 11 等旧版浏览器）
- 如果想保持与 docsify v4 相同的视觉样式，可以使用 [Vue 主题（附加组件）](/themes#vue-theme-add-on)
- 针对 v4 主题特有的类或元素编写的自定义 CSS，可能需要针对 v5 进行更新
- v5 核心主题可以通过 CSS 变量进行定制，详情请参阅[主题定制](/themes#customization)

就是这样！你的 docsify 网站现在应该已经运行在 v5 上了。
