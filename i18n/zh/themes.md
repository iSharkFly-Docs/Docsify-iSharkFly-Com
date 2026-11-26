# 主题

## 核心主题

Docsify 的「核心」主题（Core theme）包含渲染 Docsify 站点所需的全部样式和[主题属性](#theme-properties)。这个主题本身就可以作为一个极简主题使用，也可以与[主题附加组件](#theme-add-ons)组合使用，或通过核心[类](#classes)进行调整，还可以作为[自定义](#customization)的起点。

<!-- prettier-ignore -->
```html
<!-- Core Theme -->
<link rel="stylesheet" href="//cdn.jsdelivr.net/npm/docsify@5/dist/themes/core.min.css" />
```

## 主题附加组件

主题附加组件（Theme add-ons）需要与[核心主题](#core-theme)配合使用。附加组件包含的 CSS 规则会修改[主题属性](#theme-properties)的值，或添加自定义样式声明，或两者兼有。它们通常（但并非总是）可以与其他附加组件一起使用。

> [!IMPORTANT] 重要
> 主题附加组件必须在[核心主题](#core-theme)之后加载。

<!-- prettier-ignore -->
```html
<!-- Core Theme -->
<link rel="stylesheet" href="..." />

<!-- Theme (add-on) -->
<link rel="stylesheet" href="..." />
```

### Core Dark（附加组件）

[核心主题](#core-theme)的深色模式样式。通过指定 `media` 属性，可以让这些样式仅在操作系统启用深色模式时生效。

<label>
  <input
    class="toggle"
    type="checkbox"
    value="core-dark"
    data-group="addon"
    data-sheet
  >
  预览 Core Dark
</label>
<br>
<label>
  <input
    class="toggle"
    type="checkbox"
    value="core-dark-auto"
    data-group="addon"
    data-sheet
  >
  预览 Core Dark（仅深色模式）
</label>

<!-- prettier-ignore -->
```html
<!-- Core Dark (add-on) -->
<link rel="stylesheet" href="//cdn.jsdelivr.net/npm/docsify@5/dist/themes/addons/core-dark.min.css" />
```

<!-- prettier-ignore -->
```html
<!-- Core Dark - Dark Mode Only (add-on) -->
<link rel="stylesheet" href="//cdn.jsdelivr.net/npm/docsify@5/dist/themes/addons/core-dark.min.css" media="(prefers-color-scheme: dark)" />
```

### Vue 主题（附加组件）

广受欢迎的 Docsify v4 主题。

<label>
  <input
   class="toggle"
   type="checkbox"
   value="vue"
   data-group="addon"
   data-sheet
  >
  预览 Vue
</label>

<!-- prettier-ignore -->
```html
<!-- Vue Theme (add-on) -->
<link rel="stylesheet" href="//cdn.jsdelivr.net/npm/docsify@5/dist/themes/addons/vue.min.css" />
```

## 类

[核心主题](#core-theme)提供了若干 CSS 类（Class），用于自定义你的 Docsify 站点。这些类应添加到 `index.html` 页面的 `<body>` 元素上。

<!-- prettier-ignore -->
```html
<body class="...">
```

### 加载动画

在等待 Docsify 初始化时显示加载动画。

<!-- prettier-ignore -->
```html
<body class="loading">
```

<output v-pre data-lang="output">
  <div class="loading" style="margin: auto;"></div>
</output>

### 侧边栏箭头

在侧边栏（Sidebar）的页面链接上显示展开/折叠图标。

只有启用
[`collapsibleSidebarGroups`](configuration.md?id=collapsiblesidebargroups)
后，根级分组标题才会显示箭头。

<label>
  <input class="toggle" type="checkbox" value="sidebar-chevron-right" data-class data-group="sidebar-chevron"> 预览 <code>sidebar-chevron-right</code>
</label>
<br>
<label>
  <input class="toggle" type="checkbox" value="sidebar-chevron-left" data-class data-group="sidebar-chevron"> 预览 <code>sidebar-chevron-left</code>
</label>
<br>
<label>
  <input class="toggle" type="checkbox" value="sidebar-chevron-root-hidden" data-class> 使用 <code>sidebar-chevron-root-hidden</code> 隐藏根级箭头
</label>

<!-- prettier-ignore -->
```html
<body class="sidebar-chevron-right">
```

<!-- prettier-ignore -->
```html
<body class="sidebar-chevron-left">
```

如果要隐藏所有根级页面链接和分组标题上的箭头，同时保留嵌套页面链接上的箭头，
可以添加 `sidebar-chevron-root-hidden` 类：

<!-- prettier-ignore -->
```html
<body class="sidebar-chevron-right sidebar-chevron-root-hidden">
```

如果不想让某些页面链接显示箭头，可以像下面这样添加 `no-chevron` 类：

```md
[My Page](page.md ':class=no-chevron')
```

**主题属性**

<!-- prettier-ignore -->
```css
:root {
  --sidebar-chevron-collapsed-color: var(--color-mono-3);
  --sidebar-chevron-expanded-color : var(--theme-color);
}
```

### 侧边栏分组

让侧边栏中的各组链接在视觉上区分开。

<label>
  <input class="toggle" type="checkbox" value="sidebar-group-box" data-class data-group="sidebar-group"> 预览 <code>sidebar-group-box</code>
</label>
<br>
<label>
  <input class="toggle" type="checkbox" value="sidebar-group-underline" data-class data-group="sidebar-group"> 预览 <code>sidebar-group-underline</code>
</label>

<!-- prettier-ignore -->
```html
<body class="sidebar-group-box">
```

<!-- prettier-ignore -->
```html
<body class="sidebar-group-underline">
```

### 侧边栏链接截断

将多行的侧边栏链接限制为一行，超出部分以省略号显示。

<label>
  <input class="toggle" type="checkbox" value="sidebar-link-clamp" data-class>
  预览 <code>sidebar-link-clamp</code>
</label>

<!-- prettier-ignore -->
```html
<body class="sidebar-link-clamp">
```

### 侧边栏开关

在侧边栏开关按钮中显示「汉堡」（hamburger）图标（三条横线），代替默认的「烤串」（kebab）图标。

<label>
  <input class="toggle" type="checkbox" value="sidebar-toggle-chevron" data-class data-group="sidebar-toggle">
  预览 <code>sidebar-toggle-chevron</code>
</label>
<br>
<label>
  <input class="toggle" type="checkbox" value="sidebar-toggle-hamburger" data-class data-group="sidebar-toggle">
  预览 <code>sidebar-toggle-hamburger</code>
</label>

<!-- prettier-ignore -->
```html
<body class="sidebar-toggle-chevron">
```

<!-- prettier-ignore -->
```html
<body class="sidebar-toggle-hamburger">
```

## 自定义

Docsify 提供了[主题属性](#theme-properties)，方便你自定义那些经常需要修改的样式。

1. 在 `index.html` 中主题样式表之后添加一个 `<style>` 标签。

   <!-- prettier-ignore -->
   ```html
   <!-- Theme -->
   <link rel="stylesheet" href="//cdn.jsdelivr.net/npm/docsify@5/dist/themes/core.min.css" />

   <!-- Custom theme styles -->
   <style>
     :root {
       /* ... */
     }
   </style>
   ```

   也可以在 Markdown 中按页面设置主题属性。

   ```markdown
   # My Heading

   Hello, World!

   <style>
     :root {
       /* ... */
     }
   </style>
   ```

2. 在 `:root` 声明中设置自定义[主题属性](#theme-properties)。

   <!-- prettier-ignore -->
   ```css
   :root {
     --theme-color: red;
     --font-size  : 15px;
     --line-height: 1.5;
   }
   ```

   自定义[主题属性](#theme-properties)可以有条件地只在浅色模式或深色模式下生效，也可以两者都生效。

   <!-- prettier-ignore -->
   ```css
   /* Light and dark mode */
   :root {
     --theme-color: pink;
   }

   /* Light mode only */
   @media (prefers-color-scheme: light) {
     :root {
       --color-bg  : #eee;
       --color-text: #444;
     }
   }

   /* Dark mode only */
   @media screen and (prefers-color-scheme: dark) {
     :root {
       --color-bg  : #222;
       --color-text: #ddd;
     }
   }
   ```

3. 如需使用自定义字体，可以添加 Web 字体资源，并按需修改 `--font-family` 相关属性：

   <!-- prettier-ignore -->
   ```css
   /* Fonts: Noto Sans, Noto Emoji, Noto Mono */
   @import url('https://fonts.googleapis.com/css2?family=Noto+Color+Emoji&family=Noto+Sans+Mono:wght@100..900&family=Noto+Sans:ital,wght@0,100..900;1,100..900&display=swap');

   :root {
     --font-family      : 'Noto Sans', sans-serif;
     --font-family-emoji: 'Noto Color Emoji', sans-serif;
     --font-family-mono : 'Noto Sans Mono', monospace;
   }
   ```

   > [!TIP] 提示
   > **主题作者**：建议提供手动加载推荐 Web 字体的说明，而不是在主题中通过 `@import` 直接引入。这样，偏好其他字体的用户就不必加载你推荐的 Web 字体了。

4. 高级样式可能需要自定义 CSS 声明。这很正常，但在 Docsify 发布新版本后，自定义 CSS 声明可能会失效。为避免使用自定义 CSS 声明时可能出现的问题，请尽量使用[主题属性](#theme-properties)代替自定义声明，或将 [CDN](cdn) 地址锁定到[特定版本](cdn#specific-version)。

   ```css
   .sidebar li.active > a {
     border-right: 3px solid var(--theme-color);
   }
   ```

## 主题属性

以下属性适用于所有官方 Docsify 主题。下面列出的是「核心」主题的默认值。

> [!TIP] 提示
> **主题和插件作者**：我们鼓励你使用这些自定义主题属性，并在你的项目中提供类似的自定义选项。

### 常用

以下是最常修改的主题属性。另外也可以使用[高级](#advanced)主题属性，但通常不需要修改它们。

[\_vars.css](https://raw.githubusercontent.com/docsifyjs/docsify/refs/heads/develop/src/themes/shared/_vars.css)

### 高级

高级主题属性同样可以使用，但通常不需要修改。它们的值由[常用](#common)主题属性派生而来，如有需要也可以显式设置。

[\_vars-advanced.css](https://raw.githubusercontent.com/docsifyjs/docsify/refs/heads/develop/src/themes/shared/_vars-advanced.css)

## 社区

更多社区主题请参阅 [Awesome Docsify](https://github.com/docsifyjs/awesome-docsify)。
