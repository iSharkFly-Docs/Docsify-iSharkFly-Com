# 添加页面

如果需要更多页面，只需在 docsify 目录中创建更多 Markdown 文件即可。例如创建一个名为 `guide.md` 的文件，就可以通过 `/#/guide` 访问它。

例如，目录结构如下：

```text
.
└── docs
    ├── README.md
    ├── guide.md
    └── zh-cn
        ├── README.md
        └── guide.md
```

对应的路由：

```text
docs/README.md        => http://domain.com
docs/guide.md         => http://domain.com/#/guide
docs/zh-cn/README.md  => http://domain.com/#/zh-cn/
docs/zh-cn/guide.md   => http://domain.com/#/zh-cn/guide
```

## 侧边栏

要使用侧边栏（Sidebar），你可以创建自己的 `_sidebar.md`（示例可参考[本文档的侧边栏](https://github.com/docsifyjs/docsify/blob/main/docs/_sidebar.md)）：

首先，需要把 `loadSidebar` 设置为 **true**。详细说明见[配置项（Configuration）章节](configuration#loadsidebar)。

```html
<!-- index.html -->

<script>
  window.$docsify = {
    loadSidebar: true,
  };
</script>
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/docsify.min.js"></script>
```

创建 `_sidebar.md`：

```markdown
<!-- docs/_sidebar.md -->

- [Home](/)
- [Page 1](page-1.md)
```

创建分组标题：

```markdown
<!-- docs/_sidebar.md -->

- Section Header 1

  - [Home](/)
  - [Page 1](page-1.md)

- Section Header 2

  - [Page 2](page-2.md)
  - [Page 3](page-3.md)
```

你需要在 `./docs` 目录中创建一个 `.nojekyll` 文件，以防止 GitHub Pages 忽略以下划线开头的文件。

> [!IMPORTANT] 重要
> docsify 只会在当前文件夹中查找 `_sidebar.md` 并使用它，找不到时会回退到通过 `window.$docsify.loadSidebar` 配置的那个文件。

示例文件结构：

```text
└── docs/
    ├── _sidebar.md
    ├── index.md
    ├── getting-started.md
    └── running-services.md
```

## 嵌套侧边栏

你可能希望在页面跳转后，侧边栏随之更新，以反映当前所在的目录。这可以通过在每个文件夹中添加一个 `_sidebar.md` 文件来实现。

`_sidebar.md` 会从每一层目录中加载。如果当前目录没有 `_sidebar.md`，则会回退到上一级目录。例如当前路径为 `/guide/quick-start`，则会从 `/guide/_sidebar.md` 加载 `_sidebar.md`。

你可以配置 `alias` 来避免不必要的回退。

```html
<script>
  window.$docsify = {
    loadSidebar: true,
    alias: {
      '/.*/_sidebar.md': '/_sidebar.md',
    },
  };
</script>
```

> [!IMPORTANT] 重要
> 你可以在子目录中创建一个 `README.md` 文件，作为该路由的默认页面。

## 用侧边栏选中项设置页面标题

页面的 `title` 标签由侧边栏中*选中*条目的名称生成。为了更好的 SEO，你可以在文件名后面指定一个字符串来自定义标题。

```markdown
<!-- docs/_sidebar.md -->

- [Home](/)
- [Guide](guide.md 'The greatest guide in the world')
```

## 目录

创建 `_sidebar.md` 之后，侧边栏内容会根据 Markdown 文件中的标题自动生成。

自定义侧边栏也可以通过设置 `subMaxLevel` 自动生成目录，参见 [subMaxLevel 配置项](configuration#submaxlevel)。

```html
<!-- index.html -->

<script>
  window.$docsify = {
    loadSidebar: true,
    subMaxLevel: 2,
  };
</script>
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/docsify.min.js"></script>
```

## 忽略子标题

设置了 `subMaxLevel` 后，默认每个标题都会自动添加到目录中。如果想忽略某个标题，可以给它加上 `<!-- {docsify-ignore} -->`。

```markdown
# Getting Started

## Header <!-- {docsify-ignore} -->

This header won't appear in the sidebar table of contents.
```

要忽略某个页面上的所有标题，可以在该页面的第一个标题上使用 `<!-- {docsify-ignore-all} -->`。

```markdown
# Getting Started <!-- {docsify-ignore-all} -->

## Header

This header won't appear in the sidebar table of contents.
```

使用时，`<!-- {docsify-ignore} -->` 和 `<!-- {docsify-ignore-all} -->` 都不会在页面上渲染出来。

`{docsify-ignore}` 和 `{docsify-ignore-all}` 也能起到同样的作用。
