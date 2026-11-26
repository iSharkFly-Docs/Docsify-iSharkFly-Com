# 封面

把 `coverpage` 设置为 **true** 即可开启封面（Cover page）功能。参见 [coverpage 配置项](configuration#coverpage)。

## 基本用法

把 `coverpage` 设置为 **true**，并创建 `_coverpage.md`：

```js
window.$docsify = {
  coverpage: true,
};
```

```markdown
<!-- _coverpage.md -->

![logo](_media/icon.svg)

# docsify

> A magical documentation site generator

- Simple and lightweight
- No statically built HTML files
- Multiple themes

[GitHub](https://github.com/docsifyjs/docsify/)
[Get Started](#docsify)
```

## 自定义

可以通过[主题属性](themes#theme-properties)自定义封面：

<!-- prettier-ignore -->
```css
:root {
  --cover-bg         : url('path/to/image.png');
  --cover-bg-overlay : rgba(0, 0, 0, 0.5);
  --cover-color      : #fff;
  --cover-title-color: var(--theme-color);
  --cover-title-font : 600 var(--font-size-xxxl) var(--font-family);
}
```

另外，也可以在封面的 Markdown 中指定背景色或背景图片。

```markdown
<!-- 背景色 -->

![color](#f0f0f0)
```

```markdown
<!-- 背景图片 -->

![](_media/bg.png)
```

## 封面作为首页

通常封面和首页会同时出现。当然，你也可以通过 [`onlyCover`](configuration#onlycover) 选项让封面单独显示。

## 多个封面

如果你的文档网站有多种语言，设置多个封面可能会很有用。

例如，你的文档结构如下：

```text
.
└── docs
    ├── README.md
    ├── guide.md
    ├── _coverpage.md
    └── zh-cn
        ├── README.md
        └── guide.md
        └── _coverpage.md
```

那么你可以这样设置：

```js
window.$docsify = {
  coverpage: ['/', '/zh-cn/'],
};
```

或者指定特定的文件名：

```js
window.$docsify = {
  coverpage: {
    '/': 'cover.md',
    '/zh-cn/': 'cover.md',
  },
};
```
