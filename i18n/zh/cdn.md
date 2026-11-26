# CDN

docsify 的 [npm 包](https://www.npmjs.com/package/docsify)在每次发布时都会自动发布到各个 CDN，可以在这些 CDN 上浏览包的内容。

docsify 推荐首选 [jsDelivr](//cdn.jsdelivr.net) 作为 CDN：

- https://cdn.jsdelivr.net/npm/docsify/

也可以使用其他 CDN，在无法访问 jsDelivr 的地区可能需要用到它们：

- https://cdnjs.com/libraries/docsify
- https://unpkg.com/browse/docsify/

## 指定版本

请注意下方 CDN 地址中的 `@` 版本锁定。通过它可以指定最新的主版本、次版本、修订版本，或者某个具体的 [semver](https://semver.org) 版本号。

- 主版本（MAJOR）包含不兼容的变更<br>
  `1.0.0` → `2.0.0`
- 次版本（MINOR）包含向下兼容的新功能<br>
  `1.0.0` → `1.1.0`
- 修订版本（PATCH）包含向下兼容的问题修复<br>
  `1.0.0` → `1.0.1`

去掉文件名中的 `.min` 即可获取未压缩的资源。

## 最新主版本

指定最新主版本后，你的网站会在新版本发布时自动获得所有向下兼容的改进（次版本更新）和问题修复（修订版本更新）。如果你希望在新版本发布时以最小的风险、零维护地保持网站更新，这是个不错的选择。

> [!TIP] 提示
> 发布新的主版本时，你需要手动更新 CDN 地址中 `@` 符号后面的主版本号。

<!-- prettier-ignore -->
```html
<!-- Theme -->
<link rel="stylesheet" href="//cdn.jsdelivr.net/npm/docsify@5/dist/themes/addons/vue.min.css" />

<!-- Docsify -->
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/docsify.min.js"></script>
```

## 具体版本

指定确切的版本号可以避免今后的任何更新影响你的网站。如果你希望在新版本发布时手动更新资源，这是个不错的选择。

> [!TIP] 提示
> 发布新版本时，你需要手动更新 CDN 地址中 `@` 符号后面的版本号。

<!-- prettier-ignore -->
```html
<!-- Theme -->
<link rel="stylesheet" href="//cdn.jsdelivr.net/npm/docsify@5.0.0/dist/themes/addons/vue.min.css" />

<!-- Docsify -->
<script src="//cdn.jsdelivr.net/npm/docsify@5.0.0/dist/docsify.min.js"></script>
```
