# 配置项

你可以通过把 `window.$docsify` 定义为一个对象来配置 docsify：

```html
<script>
  window.$docsify = {
    repo: 'docsifyjs/docsify',
    maxLevel: 3,
    coverpage: true,
  };
</script>
```

docsify 也提供 ES 模块版本。从 CDN 导入 `Docsify`，再把配置对象传给新建的 `Docsify` 实例：

```html
<script type="module">
  import { Docsify } from '//cdn.jsdelivr.net/npm/docsify@5/dist/docsify.module.min.js';

  new Docsify({
    repo: 'docsifyjs/docsify',
    maxLevel: 3,
    coverpage: true,
  });
</script>
```

配置也可以定义为一个函数，此时函数的第一个参数是 docsify 的 `vm` 实例，函数需要返回一个配置对象。这样就可以在 markdown 配置等地方引用 `vm`：

```html
<script>
  window.$docsify = function (vm) {
    return {
      markdown: {
        renderer: {
          code(code, lang) {
            // ... 使用 `vm` ...
          },
        },
      },
    };
  };
</script>
```

## alias

- 类型：`Object`

设置路由别名，可以自由地管理路由规则。支持正则表达式。
注意顺序很重要！如果一个路由能被多个别名匹配，先声明的别名优先。

```js
window.$docsify = {
  alias: {
    '/foo/(.*)': '/bar/$1', // 支持正则表达式
    '/zh-cn/changelog': '/changelog',
    '/changelog':
      'https://raw.githubusercontent.com/docsifyjs/docsify/main/CHANGELOG',

    // 如果使用 routerMode:'history'，可能需要这一项。
    '/.*/_sidebar.md': '/_sidebar.md', // 参见 #301
  },
};
```

> **注意** 如果把 [`routerMode`](#routermode) 改为 `'history'`，你可能需要
> 为 `_sidebar.md` 和 `_navbar.md` 文件配置别名。

## auto2top

- 类型：`Boolean`
- 默认值：`false`

切换路由时自动滚动到页面顶部。

```js
window.$docsify = {
  auto2top: true,
};
```

## autoHeader

- 类型：`Boolean`
- 默认值：`false`

如果同时启用了 `loadSidebar` 和 `autoHeader`，对于 `_sidebar.md` 中的每个链接，会在页面转换为 HTML 之前为其添加一个标题——但仅当页面中还没有 H1 标题时才会添加。

详情参见 [#78](https://github.com/docsifyjs/docsify/issues/78)。

```js
window.$docsify = {
  loadSidebar: true,
  autoHeader: true,
};
```

## basePath

- 类型：`String`

网站的根路径。可以设置为其他目录，也可以设置为其他域名。

```js
window.$docsify = {
  basePath: '/path/',

  // 从其他网站加载文件
  basePath: 'https://docsify.js.org/',

  // 甚至可以从其他仓库加载文件
  basePath:
    'https://raw.githubusercontent.com/ryanmcdermott/clean-code-javascript/master/',
};
```

## catchPluginErrors

- 类型：`Boolean`
- 默认值：`true`

决定 docsify 是否自动处理插件（Plugin）中未捕获的 _同步_ 错误。这样可以避免插件错误影响 docsify 正常渲染线上网站的内容。

## collapseSidebarGroups

- 类型：`Boolean`
- 默认值：`false`

在启用 `collapsibleSidebarGroups` 时，初始状态下折叠侧边栏（Sidebar）的所有根分组。
访问者仍然可以点击分组标题来展开或折叠每个分组，
并且在页面之间跳转时会保留他们的选择。

```js
window.$docsify = {
  collapseSidebarGroups: true,
  collapsibleSidebarGroups: true,
};
```

## collapsibleSidebarGroups

- 类型：`Boolean`
- 默认值：`false`

允许访问者通过点击分组标题，或使用 <kbd>Enter</kbd> 和 <kbd>Space</kbd> 键，
展开和折叠侧边栏的根分组。如果启用了侧边栏箭头主题类，
这些分组标题上也会显示箭头图标。

```js
window.$docsify = {
  collapsibleSidebarGroups: true,
};
```

## cornerExternalLinkTarget

- 类型：`String`
- 默认值：`'_blank'`

右上角外部链接的打开方式。默认为 `'_blank'`（在新窗口或新标签页中打开）

```js
window.$docsify = {
  cornerExternalLinkTarget: '_self', // 默认值：'_blank'
};
```

## coverpage

- 类型：`Boolean|String|String[]|Object`
- 默认值：`false`

启用[封面（Cover page）功能](/cover)。设为 true 时会加载 `_coverpage.md`。

```js
window.$docsify = {
  coverpage: true,

  // 自定义文件名
  coverpage: 'cover.md',

  // 多个封面
  coverpage: ['/', '/zh-cn/'],

  // 多个封面，并自定义文件名
  coverpage: {
    '/': 'cover.md',
    '/zh-cn/': 'cover.md',
  },
};
```

## el

- 类型：`String`
- 默认值：`'#app'`

初始化时要挂载的 DOM 元素。可以是 CSS 选择器字符串，也可以是一个实际的 [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement)。

```js
window.$docsify = {
  el: '#app',
};
```

## executeScript

- 类型：`Boolean`
- 默认值：`null`

执行页面中的脚本。只解析第一个 script 标签（[示例](themes)）。如果检测到 Vue，则默认为 `true`。

```js
window.$docsify = {
  executeScript: true,
};
```

```markdown
## This is test

<script>
  console.log(2333)
</script>
```

注意，如果运行的是外部脚本，例如内嵌的 jsfiddle 示例，请确保引入 [external-script](/plugins#external-script) 插件。

## ext

- 类型：`String`
- 默认值：`'.md'`

请求文件的扩展名。

```js
window.$docsify = {
  ext: '.md',
};
```

## externalLinkRel

- 类型：`String`
- 默认值：`'noopener'`

默认值 `'noopener'`（no opener）可以防止新打开的外部页面（当 [externalLinkTarget](#externallinktarget) 为 `'_blank'` 时）获得控制我们页面的能力。当它不是 `'_blank'` 时不会设置 `rel`。关于为什么可能需要使用这个选项，参见[这篇文章](https://mathiasbynens.github.io/rel-noopener/)。

```js
window.$docsify = {
  externalLinkRel: '', // 默认值：'noopener'
};
```

## externalLinkTarget

- 类型：`String`
- 默认值：`'_blank'`

markdown 中外部链接的打开方式。默认为 `'_blank'`（在新窗口或新标签页中打开）

```js
window.$docsify = {
  externalLinkTarget: '_self', // 默认值：'_blank'
};
```

## fallbackLanguages

- 类型：`Array<string>`

一个语言列表。当请求某个页面而该语言下不存在这个页面时，这些语言会回退到默认语言。

示例：

- 尝试获取 `/de/overview` 页面。如果该页面存在，就显示它。
- 然后尝试获取默认页面 `/overview`（取决于默认语言）。如果该页面存在，就显示它。
- 最后显示 404 页面。

```js
window.$docsify = {
  fallbackLanguages: ['fr', 'de'],
};
```

## fallbackDefaultLanguage

- 类型：`String`
- 默认值：`''`

当请求某个页面而该语言下不存在这个页面时，docsify 会回退到这个选项指定的语言。

例如，在上面描述的场景中，如果 `/de/overview` 不存在，并且 `fallbackDefaultLanguage` 配置为 `zh-cn`，docsify 会获取 `/zh-cn/overview` 而不是 `/overview`。

```js
window.$docsify = {
  fallbackLanguages: ['fr', 'de'],
  fallbackDefaultLanguage: 'zh-cn', // 默认值：''
};
```

## formatUpdated

- 类型：`String|Function`

我们可以通过 **{docsify-updated<span>}</span>** 变量显示文件的更新日期，并通过 `formatUpdated` 设置日期格式。
参见 https://github.com/lukeed/tinydate#patterns

```js
window.$docsify = {
  formatUpdated: '{MM}/{DD} {HH}:{mm}',

  formatUpdated(time) {
    // ...

    return time;
  },
};
```

## pageTitleFormatter

- 类型：`Function`
- 默认值：`null`

可选函数，用于自定义在组合文档标题时如何使用网站的 `name`。如果提供了该函数，docsify 会用配置的 `name`（可能包含 HTML）调用它，并把返回的字符串作为标题中网站名称的部分——docsify 不会自动去除 HTML，也不会以其他方式修改这个值。如果没有提供，docsify 会使用默认行为：去除 `name` 中的 HTML 标签。

基本示例——去除 HTML 并去掉首尾空白（与 docsify 的默认行为相同）：

```js
window.$docsify = {
  name: '<span>My Site</span>',
  pageTitleFormatter(name) {
    return name ? name.replace(/<[^>]+>/g, '').trim() : '';
  },
};
```

## hideSidebar

- 类型 : `Boolean`
- 默认值：`false`

这个选项会完全隐藏侧边栏，侧边栏中不会渲染任何内容。

```js
window.$docsify = {
  hideSidebar: true,
};
```

## sidebarPosition

- 类型：`String`
- 默认值：`'left'`

控制侧边栏显示在页面的哪一侧。设置为 `'right'` 可以
把侧边栏及其切换按钮放在右侧。

```js
window.$docsify = {
  sidebarPosition: 'right',
};
```

## homepage

- 类型：`String`
- 默认值：`'README.md'`

文档目录中的 `README.md` 会被当作网站的首页，但有时你可能需要使用其他文件作为首页。

```js
window.$docsify = {
  // 改为 /home.md
  homepage: 'home.md',

  // 或者使用仓库中的 readme
  homepage:
    'https://raw.githubusercontent.com/docsifyjs/docsify/main/README.md',
};
```

## keyBindings

- 类型：`Boolean|Object`
- 默认值：`Object`
  - <kbd>\\</kbd> 切换侧边栏菜单
  - <kbd>/</kbd> 聚焦到[搜索](plugins#full-text-search)框。也支持 <kbd>alt</kbd>&nbsp;/&nbsp;<kbd>ctrl</kbd>&nbsp;+&nbsp;<kbd>k</kbd>。

把按键组合绑定到自定义的回调函数。

按键 `bindings` 定义为用 `+` 分隔、不区分大小写的字符串。修饰键的值包括 `alt`、`ctrl`、`meta` 和 `shift`。非修饰键的值应与键盘事件的 [key](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/key) 或 [code](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code) 值一致。

`callback` 函数接收一个 [keydown 事件](https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event) 作为参数。

> [!IMPORTANT] 重要
> 记得告诉网站访问者有哪些自定义快捷键可用！如果某个绑定与 DOM 元素相关联，可以考虑插入一个 `<kbd>` 元素作为视觉提示（例如 <kbd>alt</kbd> + <kbd>a</kbd>），或者添加 [title](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/title) 和 [aria-keyshortcuts](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-keyshortcuts) 属性，在悬停或聚焦时给出提示。

```js
window.$docsify = {
  keyBindings: {
    // 自定义按键绑定
    myCustomBinding: {
      bindings: ['alt+a', 'shift+a'],
      callback(event) {
        alert('Hello, World!');
      },
    },
  },
};
```

把绑定配置设置为 `false`，可以禁用全部按键绑定，也可以单独禁用某个绑定。

```js
window.$docsify = {
  // 禁用全部按键绑定
  keyBindings: false,
};
```

```js
window.$docsify = {
  keyBindings: {
    // 单独禁用某些按键绑定
    focusSearch: false,
    toggleSidebar: false,
  },
};
```

## loadNavbar

- 类型：`Boolean|String`
- 默认值：`false`

为 **true** 时从 Markdown 文件 `_navbar.md` 加载导航栏（Navbar），否则从指定的路径加载。

```js
window.$docsify = {
  // 加载 _navbar.md
  loadNavbar: true,

  // 加载 nav.md
  loadNavbar: 'nav.md',
};
```

## loadSidebar

- 类型：`Boolean|String`
- 默认值：`false`

为 **true** 时从 Markdown 文件 `_sidebar.md` 加载侧边栏，否则从指定的路径加载。

```js
window.$docsify = {
  // 加载 _sidebar.md
  loadSidebar: true,

  // 加载 summary.md
  loadSidebar: 'summary.md',
};
```

## logo

- 类型：`String`

显示在侧边栏中的网站 logo。你可以使用 CSS 调整它的大小。

> [!IMPORTANT] 重要
> 只有同时设置了 `name` 属性，logo 才会显示。参见 [name](#name) 配置。

```js
window.$docsify = {
  logo: '/_media/icon.svg',
};
```

## markdown

- 类型：`Function`

参见 [Markdown 配置](/markdown)。

```js
window.$docsify = {
  // 对象
  markdown: {
    smartypants: true,
    renderer: {
      link() {
        // ...
      },
    },
  },

  // 函数
  markdown(marked, renderer) {
    // ...
    return marked;
  },
};
```

## maxLevel

- 类型：`Number`
- 默认值：`6`

目录的最大标题层级。

```js
window.$docsify = {
  maxLevel: 4,
};
```

## mergeNavbar

- 类型：`Boolean`
- 默认值：`false`

在小屏幕上把导航栏合并到侧边栏中。

```js
window.$docsify = {
  mergeNavbar: true,
};
```

## navbarPreservePath

- 类型：`Boolean`
- 默认值：`false`

为 **true** 时，会把当前文档路径追加到指向语言根路径的导航栏链接后面。这样切换语言时可以停留在对应的文档上。

例如，当前路径为 `/quickstart` 时，指向 `/zh-cn/` 的导航栏链接会变成 `/zh-cn/quickstart`。

```js
window.$docsify = {
  navbarPreservePath: true,
};
```

## name

- 类型：`Boolean|String`

显示在侧边栏中的网站名称。

```js
window.$docsify = {
  name: 'docsify',
};
```

name 字段也可以包含自定义 HTML，方便进行定制：

```js
window.$docsify = {
  name: '<span>docsify</span>',
};
```

为 `true` 时，网站名称会从文档的 `<title>` 标签中推断。

```js
window.$docsify = {
  name: true,
};
```

为 `false` 或空值时，不显示名称。

```js
window.$docsify = {
  name: false,
};
```

## nameLink

- 类型：`String`
- 默认值：`'window.location.pathname'`

网站 `name` 链接到的 URL。

```js
window.$docsify = {
  nameLink: '/',

  // 按路由分别设置
  nameLink: {
    '/zh-cn/': '#/zh-cn/',
    '/': '#/',
  },
};
```

## nativeEmoji

- 类型：`Boolean`
- 默认值：`false`

使用 GitHub 风格的 emoji 图片或原生 emoji 字符来渲染 emoji 简码。

```js
window.$docsify = {
  nativeEmoji: true,
};
```

```markdown
:smile:
:partying_face:
:joy:
:+1:
:-1:
```

为 `false` 时显示 GitHub 风格的图片：

<output v-pre data-lang="output">
  <img class="emoji" src="https://github.githubassets.com/images/icons/emoji/unicode/1f604.png" alt="smile">
  <img class="emoji" src="https://github.githubassets.com/images/icons/emoji/unicode/1f973.png" alt="partying_face">
  <img class="emoji" src="https://github.githubassets.com/images/icons/emoji/unicode/1f602.png" alt="joy">
  <img class="emoji" src="https://github.githubassets.com/images/icons/emoji/unicode/1f44d.png" alt="+1">
  <img class="emoji" src="https://github.githubassets.com/images/icons/emoji/unicode/1f44e.png" alt="-1">
</output>

为 `true` 时显示原生字符：

<output v-pre data-lang="output">
  <span class="emoji">😄︎</span>
  <span class="emoji">🥳︎</span>
  <span class="emoji">😂︎</span>
  <span class="emoji">👍︎</span>
  <span class="emoji">👎︎</span>
</output>

如果要把简码作为文本显示，可以把 `:` 字符替换为 HTML 实体 `&colon;`。

```markdown
&colon;100&colon;
```

<output v-pre data-lang="output">

&colon;100&colon;

</output>

## noCompileLinks

- 类型：`Array<string>`

有时我们不希望 docsify 处理我们的链接，参见 [#203](https://github.com/docsifyjs/docsify/issues/203)。可以通过指定一个字符串数组来跳过对某些链接的编译。每个字符串都会被转换为正则表达式（`RegExp`），并用它匹配链接的 _完整_ href。

```js
window.$docsify = {
  noCompileLinks: ['/foo', '/bar/.*'],
};
```

## noEmoji

- 类型：`Boolean`
- 默认值：`false`

禁用 emoji 解析，所有 emoji 简码都按文本渲染。

```js
window.$docsify = {
  noEmoji: true,
};
```

```markdown
:100:
```

<output v-pre data-lang="output">

&colon;100&colon;

</output>

如果只想禁用个别简码的 emoji 解析，可以把 `:` 字符替换为 HTML 实体 `&colon;`。

```markdown
:100:

&colon;100&colon;
```

<output v-pre data-lang="output">

:100:

&colon;100&colon;

</output>

## notFoundPage

- 类型：`Boolean|String|Object`
- 默认值：`false`

显示默认的 "404 - Not Found" 消息：

```js
window.$docsify = {
  notFoundPage: false,
};
```

加载 `_404.md` 文件：

```js
window.$docsify = {
  notFoundPage: true,
};
```

加载自定义路径的 404 页面：

```js
window.$docsify = {
  notFoundPage: 'my404.md',
};
```

根据本地化设置加载对应的 404 页面：

```js
window.$docsify = {
  notFoundPage: {
    '/': '_404.md',
    '/de': 'de/_404.md',
  },
};
```

> 注意：fallbackLanguages 选项与 `notFoundPage` 选项不能同时生效。

## onlyCover

- 类型：`Boolean`
- 默认值：`false`

访问首页时只加载封面。

```js
window.$docsify = {
  onlyCover: false,
};
```

## plugins

参见[插件](/plugins)。

## relativePath

- 类型：`Boolean`
- 默认值：`false`

为 **true** 时，链接相对于当前上下文解析。

例如，目录结构如下：

```text
.
└── docs
    ├── README.md
    ├── guide.md
    └── zh-cn
        ├── README.md
        ├── guide.md
        └── config
            └── example.md
```

在 **启用** 相对路径、当前 URL 为 `http://domain.com/zh-cn/README` 时，下列链接会解析为：

```text
guide.md              => http://domain.com/zh-cn/guide
config/example.md     => http://domain.com/zh-cn/config/example
../README.md          => http://domain.com/README
/README.md            => http://domain.com/README
```

```js
window.$docsify = {
  // 启用相对路径
  relativePath: true,

  // 禁用相对路径（默认值）
  relativePath: false,
};
```

## repo

- 类型：`String`

配置仓库地址或 `username/repo` 格式的字符串，会在网站右上角添加一个 [GitHub Corner](http://tholman.com/github-corners/) 挂件。

```js
window.$docsify = {
  repo: 'docsifyjs/docsify',
  // 或者
  repo: 'https://github.com/docsifyjs/docsify/',
};
```

如果未定义或为空，则不显示 GitHub Corner。

## requestHeaders

- 类型：`Object`

设置请求资源时的请求头。

```js
window.$docsify = {
  requestHeaders: {
    'x-token': 'xxx',
  },
};
```

例如设置缓存

```js
window.$docsify = {
  requestHeaders: {
    'cache-control': 'max-age=600',
  },
};
```

## routerMode

配置网站路径使用的 URL 格式。

- 类型：`String`
- 默认值：`'hash'`

```js
window.$docsify = {
  routerMode: 'history', // 默认值：'hash'
};
```

对于静态部署的网站（例如部署在 GitHub Pages 上），基于 hash 的路由
配置起来更简单。对于可以重写 URL 的网站，基于 history 的格式
更好（尤其是在搜索引擎优化方面，基于 hash 的路由
对搜索引擎不太友好）。

基于 hash 的路由意味着地址栏中所有 URL 路径都会带上 `/#/` 前缀。
这是一种技巧：网站先加载 `/index.html`，然后
根据 `#` 后面的路径决定要加载哪个 markdown 文件。
例如，一个完整的基于 hash 的 URL 可能是这样的：
`https://example.com/#/path/to/page`。浏览器实际加载的是
`https://example.com`（假设你的静态服务器默认提供
`index.html`，大多数服务器都是如此），然后 docsify 的 JavaScript 代码会
查看 `/#/...` 部分，确定要加载并渲染的 markdown 文件。
此外，点击链接时，docsify 路由器会动态修改
hash 之后的内容。无论如何，`location.pathname` 的值始终是
`/`。在浏览器中访问这样的 URL 时，hash 路径部分 _不会_
发送给服务器。

另一方面，基于 history 的路由意味着 docsify 的 JavaScript 会使用
[History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API)
动态修改 URL，而不使用 `#`。这样所有 URL 都会被搜索引擎
视为「真实」的 URL，在浏览器中访问 URL 时，完整路径会被发送给
服务器。例如，URL 可能是
`https://example.com/path/to/page`。浏览器会尝试直接从服务器加载这个完整的 URL，
而不仅仅是 `https://example.com`。这样做的好处是
这类 URL 对搜索引擎友好得多，可以
被索引（耶！）。但缺点是，你的服务器或者
托管网站文件的地方必须能够处理这些 URL。很多静态
网站托管服务都支持配置「重写规则」，让
服务器无论访问什么路径都始终返回 `/index.html`。
`location.pathname` 的值会显示为 `/path/to/page`，因为
它确实被发送给了服务器。

简而言之：先从 `hash` 路由（默认值）开始。如果你愿意折腾，可以学习
如何配置服务器，然后切换到 `history` 模式，以获得 URL 中不带 `#` 的更好体验
以及更好的 SEO 效果。

> **注意** 如果使用 `routerMode: 'history'`，你可能需要添加
> [`alias`](#alias)，让 `_sidebar.md` 和 `_navbar.md` 文件无论访问哪个路径
> 都总能被加载。
>
> ```js
> window.$docsify = {
>   routerMode: 'history',
>   alias: {
>     '/.*/_sidebar.md': '/_sidebar.md',
>     '/.*/_navbar.md': '/_navbar.md',
>   },
> };
> ```

## routes

- 类型：`Object`

定义可以动态提供内容的「虚拟」路由。路由是从预期路径到字符串或函数的映射。如果映射的值是字符串，它会被当作 markdown 进行解析；如果是函数，则该函数应返回 markdown 内容。

路由函数最多接收三个参数：

1. `route` - 被请求的路由路径（例如 `/bar/baz`）
2. `matched` - 路由匹配到的 [`RegExpMatchArray`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match)（例如对于 `/bar/(.+)`，会得到 `['/bar/baz', 'baz']`）
3. `next` - 一个回调函数，当路由函数是异步的时候可以调用它

注意顺序很重要！路由按照声明的顺序进行匹配，所以如果有相互重叠的路由，你可能需要把更具体的路由放在前面。

```js
window.$docsify = {
  routes: {
    // 基本匹配，返回字符串
    '/foo': '# Custom Markdown',

    // 正则匹配，使用同步函数
    '/bar/(.*)'(route, matched) {
      return '# Custom Markdown';
    },

    // 正则匹配，使用异步函数
    '/baz/(.*)'(route, matched, next) {
      fetch('/api/users?id=12345')
        .then(response => {
          next('# Custom Markdown');
        })
        .catch(err => {
          // 处理错误……
        });
    },
  },
};
```

除了字符串以外，路由函数还可以返回假值（`null` \ `undefined`），表示忽略当前请求：

```js
window.$docsify = {
  routes: {
    // 接受除 dogs 以外的所有请求（同步）
    '/pets/(.+)'(route, matched) {
      if (matched[0] === 'dogs') {
        return null;
      } else {
        return 'I like all pets but dogs';
      }
    }

    // 接受除 cats 以外的所有请求（异步）
    '/pets/(.*)'(route, matched, next) {
      if (matched[0] === 'cats') {
        next();
      } else {
        // 异步任务……
        next('I like all pets but cats');
      }
    }
  }
}
```

最后，如果某个路径对应一个真实的 markdown 文件（因此不应该被你的路由匹配），可以通过显式返回 `false` 让它不参与匹配：

```js
window.$docsify = {
  routes: {
    // 访问 /pets/cats 时，docsify 会跳过所有路由，去查找 "pets/cats.md"
    '/pets/cats'(route, matched) {
      return false;
    }

    // 而其他任何宠物都会在这里生成动态内容
    '/pets/(.+)'(route, matched) {
      const pet = matched[0];
      return `your pet is ${pet} (but not a cat)`;
    }
  }
}
```

## skipLink

- 类型：`Boolean|String|Object`
- 默认值：`'Skip to main content'`

决定是否渲染以及如何渲染网站的[跳过导航链接](https://webaim.org/techniques/skipnav/)。

```js
// 为所有路由渲染跳过链接
window.$docsify = {
  skipLink: 'Skip to content',
};
```

```js
// 根据路由路径渲染本地化的跳过链接
window.$docsify = {
  skipLink: {
    '/es/': 'Saltar al contenido principal',
    '/de-de/': 'Ga naar de hoofdinhoud',
    '/ru-ru/': 'Перейти к основному содержанию',
    '/zh-cn/': '跳到主要内容',
  },
};
```

```js
// 不渲染跳过链接
window.$docsify = {
  skipLink: false,
};
```

```js
// 使用默认值
window.$docsify = {
  skipLink: true, // "Skip to main content"
};
```

## subMaxLevel

- 类型：`Number`
- 默认值：`0`

在自定义侧边栏中添加目录（TOC）。

```js
window.$docsify = {
  subMaxLevel: 2,
};
```

如果侧边栏中有指向首页的链接，并且希望访问根 URL 时它显示为激活状态，请确保相应地更新侧边栏：

```markdown
- Sidebar
  - [Home](/)
  - [Another page](another.md)
```

详情参见 [#1131](https://github.com/docsifyjs/docsify/issues/1131)。

## themeColor ⚠️ {#themecolor}

> [!IMPORTANT] 重要
> 从 v5 起已废弃。请使用 `--theme-color` [主题属性](themes#theme-properties)来[自定义](themes#customization)主题（Theme）颜色。

- 类型：`String`

自定义主题颜色。

```js
window.$docsify = {
  themeColor: '#3F51B5',
};
```

## topMargin ⚠️ {#topmargin}

> [!IMPORTANT] 重要
> 从 v5 起已废弃。使用固定导航栏时，请使用 `--scroll-padding-top` [主题属性](themes#theme-properties)来指定滚动边距。

- 类型：`Number|String`
- 默认值：`0`

在视口顶部添加滚动内边距。当你添加了一个粘性（sticky）或「固定」（fixed）元素，并希望自动滚动时内容能对齐到该元素的底部时，这个选项很有用。

```js
window.$docsify = {
  topMargin: 90, // 90、'90px'、'2rem' 等
};
```

## vueComponents

- 类型：`Object`

创建并注册全局 [Vue 组件](https://vuejs.org/guide/essentials/component-basics.html)。组件以组件名称为键、以包含 Vue 选项的对象为值来指定。组件的 `data` 对每个实例都是独立的，用户在网站中浏览时不会保留。

```js
window.$docsify = {
  vueComponents: {
    'button-counter': {
      template: `
        <button @click="count += 1">
          You clicked me {{ count }} times
        </button>
      `,
      data() {
        return {
          count: 0,
        };
      },
    },
  },
};
```

```markdown
<button-counter></button-counter>
```

<output v-pre data-lang="output">
  <button-counter></button-counter>
</output>

## vueGlobalOptions

- 类型：`Object`

指定全局 Vue 选项，用于没有通过 [vueMounts](#mounting-dom-elements)、[vueComponents](#components) 或 [markdown 脚本](#markdown-script)显式挂载的 Vue 内容。对全局 `data` 的修改会保留下来，并反映在所有使用全局引用的地方。

```js
window.$docsify = {
  vueGlobalOptions: {
    data() {
      return {
        count: 0,
      };
    },
  },
};
```

```markdown
<p>
  <button @click="count -= 1">-</button>
  {{ count }}
  <button @click="count += 1">+</button>
</p>
```

<output v-pre data-lang="output">
  <p>
    <button @click="count -= 1">-</button>
    {{ count }}
    <button @click="count += 1">+</button>
  </p>
</output>

## vueMounts

- 类型：`Object`

指定要挂载为 Vue 实例的 DOM 元素及其相关选项。挂载元素以 [CSS 选择器](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors)为键、以包含 Vue 选项的对象为值来指定。每次加载新页面时，docsify 会挂载主内容区域中第一个匹配的元素。挂载元素的 `data` 对每个实例都是独立的，用户在网站中浏览时不会保留。

```js
window.$docsify = {
  vueMounts: {
    '#counter': {
      data() {
        return {
          count: 0,
        };
      },
    },
  },
};
```

```markdown
<div id="counter">
  <button @click="count -= 1">-</button>
  {{ count }}
  <button @click="count += 1">+</button>
</div>
```

<output v-pre id="counter">
  <button @click="count -= 1">-</button>
  {{ count }}
  <button @click="count += 1">+</button>
</output>
