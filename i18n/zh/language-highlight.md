# 代码高亮

## Prism

Docsify 使用 [Prism](https://prismjs.com) 为代码块提供语法高亮。Prism 默认支持以下语言（也可以添加更多[语言支持](#language-support)）：

- Markup：HTML、XML、SVG、MathML、SSML、Atom、RSS
- CSS
- C-like
- JavaScript

要启用语法高亮，请使用反引号（` ``` `）创建 Markdown 代码块，并在第一行指定[语言](https://prismjs.com/#supported-languages)（例如 `html`、`css`、`js`）：

````text
```html
<p>This is a paragraph</p>
<a href="//docsify.js.org/">Docsify</a>
```
````

````text
```css
p {
  color: red;
}
```
````

````text
```js
function add(a, b) {
  return a + b;
}
```
````

上面的 Markdown 会渲染为：

```html
<p>This is a paragraph</p>
<a href="//docsify.js.org/">Docsify</a>
```

```css
p {
  color: red;
}
```

```js
function add(a, b) {
  return a + b;
}
```

## 语言支持

加载 Prism 的[语法文件](https://cdn.jsdelivr.net/npm/prismjs@1/components/)即可支持更多[语言](https://prismjs.com/#supported-languages)：

> [!IMPORTANT] 重要
> Prism 语法文件必须在 Docsify 之后加载。

```html
<script src="//cdn.jsdelivr.net/npm/prismjs@1/components/prism-bash.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/prismjs@1/components/prism-docker.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/prismjs@1/components/prism-git.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/prismjs@1/components/prism-java.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/prismjs@1/components/prism-jsx.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/prismjs@1/components/prism-markdown.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/prismjs@1/components/prism-php.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/prismjs@1/components/prism-python.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/prismjs@1/components/prism-rust.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/prismjs@1/components/prism-sql.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/prismjs@1/components/prism-swift.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/prismjs@1/components/prism-typescript.min.js"></script>
<script src="//cdn.jsdelivr.net/npm/prismjs@1/components/prism-yaml.min.js"></script>
```

## 主题支持

Docsify 官方[主题](themes)与 Prism 语法高亮主题兼容。

> [!IMPORTANT] 重要
> Prism 主题必须在 Docsify 主题之后加载。

```html
<!-- 浅色和深色模式 -->
<link
  rel="stylesheet"
  href="//cdn.jsdelivr.net/npm/prism-themes@1/themes/prism-one-light.min.css"
/>
```

主题可以只在浅色模式或深色模式下生效，也可以两者都生效

```html
<!-- 仅深色模式 -->
<link
  rel="stylesheet"
  media="(prefers-color-scheme: dark)"
  href="//cdn.jsdelivr.net/npm/prism-themes@1/themes/prism-one-dark.min.css"
/>

<!-- 仅浅色模式 -->
<link
  rel="stylesheet"
  media="(prefers-color-scheme: light)"
  href="//cdn.jsdelivr.net/npm/prism-themes@1/themes/prism-one-light.min.css"
/>
```

默认情况下，以下 Docsify [主题属性](themes#theme-properties)会覆盖 Prism 主题的样式：

```text
--border-radius
--font-family-mono
--font-size-mono
```

如果要使用 Prism 主题中指定的值，请将相应的主题属性设为 `unset`：

<!-- prettier-ignore -->
```html
<style>
  :root {
    --border-radius   : unset;
    --font-family-mono: unset;
    --font-size-mono  : unset;
  }
</style>
```

## 动态内容

动态生成的代码块可以使用 Prism 的 [`highlightElement()`](https://prismjs.com/docs/Prism.html#.highlightElement) 方法进行高亮：

```js
const code = document.createElement('code');
code.innerHTML = "console.log('Hello World!')";
code.setAttribute('class', 'language-javascript');
Prism.highlightElement(code);
```
