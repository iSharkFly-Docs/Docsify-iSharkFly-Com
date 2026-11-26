# 插件列表

以下是 Docsify 的内置插件（Plugin）和外部插件。

另请参阅如何[编写插件](/write-a-plugin)。

## 全文搜索

默认情况下，插件会识别当前页面上的超链接，并把内容保存在 `IndexedDB` 中。你也可以指定要索引的文件路径。

<!-- prettier-ignore -->
```html
<script>
  window.$docsify = {
    search: 'auto', // 默认值

    search: [
      '/',            // => /README.md
      '/guide',       // => /guide.md
      '/get-started', // => /get-started.md
      '/zh-cn/',      // => /zh-cn/README.md
    ],

    // 完整配置参数
    search: {
      // 在侧边栏中的位置（默认：作为第一个子元素插入）
      // 可选指定 insertAfter 或 insertBefore（二选一）
      insertAfter: '.app-name', // .sidebar 范围内的 CSS 选择器
      insertBefore: '.sidebar-nav', // .sidebar 范围内的 CSS 选择器

      maxAge: 86400000, // 过期时间，默认一天
      paths: [], // 要搜索的文件列表 string[]，或设为 'auto' 根据侧边栏自动发现
      placeholder: 'Type to search',

      // 本地化
      placeholder: {
        '/zh-cn/': '搜索',
        '/': 'Type to search',
      },

      noData: 'No Results!',

      // 本地化
      noData: {
        '/zh-cn/': '找不到结果',
        '/': 'No Results',
      },

      // 搜索标题的最大层级，1 - 6
      depth: 2,

      hideOtherSidebarContent: true, // 自 v5 起已弃用

      // 避免同一域名下的多个网站
      // 之间发生搜索索引冲突
      namespace: 'website-1',

      // 为不同的路径前缀（命名空间）使用不同的索引。
      // 注意：仅在 'auto' 模式下有效。
      //
      // 初始化索引时，会查找侧边栏中的第一个路径。
      // 如果它与列表中的某个前缀匹配，就切换到对应的索引。
      pathNamespaces: ['/zh-cn', '/ru-ru', '/ru-ru/v1'],

      // 也可以提供一个正则表达式来匹配前缀。这种情况下，
      // 匹配到的子字符串将用于识别索引
      pathNamespaces: /^(\/(zh-cn|ru-ru))?(\/(v1|v2))?/,

      // 显示每条结果的来源（默认：'none'）
      // 'page'：页面标题，例如 "Guide"
      // 'breadcrumb'：侧边栏路径，例如 "Basics › Guide"
      resultSource: 'none',
    },
  };
</script>
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/docsify.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/plugins/search.min.js"></script>
```

执行全文搜索时，该插件会忽略变音符号（例如，"cafe" 也会匹配 "café"）。

## Google Analytics

> 从 2023 年 7 月 1 日起，Google 的 Universal Analytics 服务将不再处理标准媒体资源中的新数据。请尽早设置并切换到 Google Analytics 4 媒体资源，并改用 docsify 的 gtag.js 插件。

引入插件并配置跟踪 ID（track id）。

```html
<script>
  window.$docsify = {
    ga: 'UA-XXXXX-Y',
  };
</script>
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/docsify.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/plugins/ga.min.js"></script>
```

也可以通过 `data-ga` 配置。

<!-- prettier-ignore -->
```html
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/docsify.min.js" data-ga="UA-XXXXX-Y"></script>
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/plugins/ga.min.js"></script>
```

## Google Analytics 4 (GA4)

引入插件并配置跟踪 ID。

```html
<script>
  // 单个 ID
  window.$docsify = {
    gtag: 'UA-XXXXX-Y',
  };

  // 多个 ID
  window.$docsify = {
    gtag: [
      'G-XXXXXXXX', // Google Analytics 4 (GA4)
      'UA-XXXXXXXX', // Google Universal Analytics (GA3)
      'AW-XXXXXXXX', // Google Ads
      'DC-XXXXXXXX', // Floodlight
    ],
  };
</script>
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/docsify.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/plugins/gtag.min.js"></script>
```

## Emoji

渲染更完整的 emoji 短代码集合。没有这个插件时，Docsify 只能渲染有限数量的 emoji 短代码。

> [!IMPORTANT] 重要
> 自 v4.13 起已弃用。Docsify 不再需要这个插件即可完整支持 emoji。

```html
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/plugins/emoji.min.js"></script>
```

## 外链脚本

如果页面中的脚本是外链脚本（通过 `src` 属性引入 js 文件），则需要使用此插件才能让它运行。

```html
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/plugins/external-script.min.js"></script>
```

## 图片缩放

Medium 风格的图片缩放，基于 [medium-zoom](https://github.com/francoischalifour/medium-zoom)。

```html
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/plugins/zoom-image.min.js"></script>
```

排除特定图片

```markdown
![](image.png ':no-zoom')
```

## 在 GitHub 上编辑

在每个页面上添加 `Edit on github` 按钮。由 [@njleonzhang](https://github.com/njleonzhang) 提供，详见此[文档](https://github.com/njleonzhang/docsify-edit-on-github)。

## 代码即时预览和 jsfiddle 集成

通过这个插件，示例代码可以即时渲染在页面上，读者可以立即看到预览效果。
读者展开演示框时，会显示源码和说明。如果点击 `Try in Jsfiddle` 按钮，
就会打开 `jsfiddle.net` 并载入该示例的代码，读者可以自行修改代码并尝试。

同时支持 [Vue](https://njleonzhang.github.io/docsify-demo-box-vue/) 和 [React](https://njleonzhang.github.io/docsify-demo-box-react/)。

## 复制到剪贴板

为所有预格式化的代码块添加一个简单的 `Click to copy` 按钮，让用户可以轻松地从文档中复制示例代码。由 [@jperasmus](https://github.com/jperasmus) 提供。

```html
<script src="//cdn.jsdelivr.net/npm/docsify-copy-code/dist/docsify-copy-code.min.js"></script>
```

详情请参阅[这里](https://github.com/jperasmus/docsify-copy-code/blob/master/README.md)。

## Disqus

Disqus 评论系统。https://disqus.com/

```html
<script>
  window.$docsify = {
    disqus: 'shortname',
  };
</script>
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/plugins/disqus.min.js"></script>
```

## Gitalk

[Gitalk](https://github.com/gitalk/gitalk) 是一个基于 GitHub Issue 和 Preact 的现代化评论组件。

```html
<link rel="stylesheet" href="//cdn.jsdelivr.net/npm/gitalk/dist/gitalk.css" />

<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/plugins/gitalk.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/gitalk/dist/gitalk.min.js"></script>
<script>
  const gitalk = new Gitalk({
    clientID: 'GitHub Application Client ID',
    clientSecret: 'GitHub Application Client Secret',
    repo: 'GitHub repo',
    owner: 'GitHub repo owner',
    admin: [
      'GitHub repo collaborators, only these guys can initialize github issues',
    ],
    // 类似 Facebook 的无干扰模式
    distractionFreeMode: false,
  });
</script>
```

## 分页导航

docsify 的分页导航插件，由 [@imyelo](https://github.com/imyelo) 提供。

```html
<script src="//cdn.jsdelivr.net/npm/docsify@5/dist/docsify.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/docsify-pagination/dist/docsify-pagination.min.js"></script>
```

点击[这里](https://github.com/imyelo/docsify-pagination#readme)获取更多信息。

## 选项卡

一个 docsify.js 插件，用于在 Markdown 中显示选项卡内容。

- [文档和示例](https://jhildenbiddle.github.io/docsify-tabs)

由 [@jhildenbiddle](https://github.com/jhildenbiddle/docsify-tabs) 提供。

## 更多插件

请参阅 [awesome-docsify](https://github.com/docsifyjs/awesome-docsify#plugins)
