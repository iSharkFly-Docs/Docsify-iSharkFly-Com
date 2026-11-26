# 快速开始

推荐全局安装 `docsify-cli`，它可以帮助你初始化网站并在本地预览。

```bash
npm i docsify-cli -g
```

## 初始化

如果想在 `./docs` 子目录中编写文档，可以使用 `init` 命令。

```bash
docsify init ./docs
```

## 编写内容

`init` 完成后，可以在 `./docs` 子目录中看到以下文件：

- `index.html` 作为入口文件
- `README.md` 作为主页
- `.nojekyll` 用于防止 GitHub Pages 忽略以下划线开头的文件

你可以直接编辑 `./docs/README.md` 来更新文档，当然也可以[添加更多页面](/adding-pages)。

## 预览网站

运行 `docsify serve` 启动本地服务器，然后在浏览器中打开 `http://localhost:3000` 预览网站。

```bash
docsify serve docs
```

> [!TIP] 提示
> 更多 `docsify-cli` 的用法，请参考 [docsify-cli 文档](https://github.com/docsifyjs/docsify-cli)。

## 手动初始化

下载或创建一个 `index.html` 模板，内容如下：

<div id="template">

<a href="#" class="button primary" download="index.html">下载模板</a>

<!-- prettier-ignore -->
```html
<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">

    <!-- Core Theme -->
    <link rel="stylesheet" href="//cdn.jsdelivr.net/npm/docsify@5/dist/themes/core.min.css">
  </head>
  <body class="loading">
    <div id="app"></div>

    <!-- Configuration -->
    <script>
      window.$docsify = {
        //...
      };
    </script>

    <!-- Docsify.js -->
    <script src="//cdn.jsdelivr.net/npm/docsify@5"></script>

    <!-- Plugins (optional) -->
    <!-- <script src="//cdn.jsdelivr.net/npm/docsify@5/dist/plugins/search.min.js"></script> -->
  </body>
</html>
```

</div>

### 指定 docsify 版本

> [!TIP] 提示
> 注意，在下面两个示例中，当 docsify 发布新的主版本时（例如 `v5.x.x`
> => `v6.x.x`），都需要手动更新 docsify 的 URL。请定期查看 docsify
> 网站，了解是否发布了新的主版本。

在 URL 中指定主版本号（`@5`），可以让你的网站自动获得
不破坏兼容性的功能增强（即「minor」更新）和缺陷修复（即「patch」
更新）。这是加载 docsify 资源的推荐方式。

<!-- prettier-ignore -->
```html
<!-- Core Theme -->
<link rel="stylesheet" href="//cdn.jsdelivr.net/npm/docsify@5/dist/themes/core.min.css">

<!-- Docsify -->
<script src="//cdn.jsdelivr.net/npm/docsify@5"></script>
```

如果你想确保绝对不会出现破坏网站的变更（非主版本更新虽然力求兼容，
但仍可能无意中引入破坏性变更），可以在 URL 的 `@` 符号后指定完整版本号。
这是最稳妥的方式，无论 docsify 未来的版本如何变化，
都能确保你的网站外观和行为保持不变。

<!-- prettier-ignore -->
```html
<!-- Core Theme -->
<link rel="stylesheet" href="//cdn.jsdelivr.net/npm/docsify@5.0.0/themes/core.min.css">

<!-- Docsify -->
<script src="//cdn.jsdelivr.net/npm/docsify@5.0.0"></script>
```

JSDelivr 支持[与 npm 兼容的 semver 版本范围](https://docs.npmjs.com/cli/v11/configuring-npm/package-json#dependencies)，
因此你也可以使用 `@^5.0.0` 这样的版本语法来获取最新的 v5 版本，
用 `@5.0.x` 获取最新的 v5.0 补丁版本（例如你会得到 5.0.4，但
不会得到 5.1.0），用 `@5.x` 获取最新的 v5 次版本和补丁版本（这
实际上与 `@5` 和 `@^5.0.0` 相同），等等。

### 手动预览网站

如果你的系统中安装了 Python，也可以很方便地用它启动一个
静态服务器来预览网站，而不必使用 `docsify-cli` 的
`docsify serve`。

```python
# Python 2
cd docs && python -m SimpleHTTPServer 3000
```

```python
# Python 3
cd docs && python -m http.server 3000
```
