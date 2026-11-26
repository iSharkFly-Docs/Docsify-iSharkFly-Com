# 自定义导航栏

## HTML

如果需要自定义导航，可以创建一个基于 HTML 的导航栏（Navbar）。

> [!IMPORTANT] 重要
> 注意，文档链接要以 `#/` 开头。

```html
<!-- index.html -->

<body>
  <nav>
    <a href="#/">EN</a>
    <a href="#/zh-cn/">简体中文</a>
  </nav>
  <div id="app"></div>
</body>
```

## Markdown

另外，你也可以把 `loadNavbar` 设置为 **true** 并创建 `_navbar.md`，用 Markdown 文件来定义导航，参见 [loadNavbar 配置项](configuration#loadnavbar)。

```html
<!-- index.html -->

<script>
  window.$docsify = {
    loadNavbar: true,
  };
</script>
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/docsify.min.js"></script>
```

```markdown
<!-- _navbar.md -->

- [En](/)
- [chinese](/zh-cn/)
```

创建下拉菜单：

```markdown
<!-- _navbar.md -->

- Translations

  - [En](/)
  - [chinese](/zh-cn/)
```

> [!IMPORTANT] 重要
> 你需要在 `./docs` 目录中创建一个 `.nojekyll` 文件，以防止 GitHub Pages 忽略以下划线开头的文件。

`_navbar.md` 会从每一层目录中加载。如果当前目录没有 `_navbar.md`，则会回退到上一级目录。例如当前路径为 `/guide/quick-start`，则会从 `/guide/_navbar.md` 加载 `_navbar.md`。

## 嵌套

你可以把条目缩进到某个父条目下面，从而创建子列表。

```markdown
<!-- _navbar.md -->

- Getting started

  - [Quick start](quickstart.md)
  - [Writing more pages](more-pages.md)
  - [Custom navbar](custom-navbar.md)
  - [Cover page](cover.md)

- Configuration

  - [Configuration](configuration.md)
  - [Themes](themes.md)
  - [Using plugins](plugins.md)
  - [Markdown configuration](markdown.md)
  - [Language highlight](language-highlight.md)
```

渲染效果如下：

![嵌套导航栏](/_images/nested-navbar.png '嵌套导航栏')

## 自定义导航栏与 emoji 插件结合使用

如果你使用了 [emoji 插件](plugins#emoji)：

```html
<!-- index.html -->

<script>
  window.$docsify = {
    // ...
  };
</script>
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/docsify.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/plugins/emoji.min.js"></script>
```

你就可以在自定义导航栏的 Markdown 文件中使用旗帜 emoji，例如：

```markdown
<!-- _navbar.md -->

- [:us:, :uk:](/)
- [:cn:](/zh-cn/)
```
