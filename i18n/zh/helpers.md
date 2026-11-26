# 文档助手

docsify 扩展了 Markdown 语法，让你的文档更易读。

> 注意：对于特殊的代码语法，最好把它们放在反引号代码中，以免与配置项或 emoji 产生冲突。

## 提示块

docsify 支持 [GitHub 风格](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#alerts)的提示块（Callout，也称为「admonition」或「alert」）。

<!-- prettier-ignore -->
> [!CAUTION] 当心
> **当心**提示块用于说明某个操作可能带来的负面后果。

<!-- prettier-ignore -->
> [!IMPORTANT] 重要
> **重要**提示块用于传达用户成功完成操作所必需的信息。

<!-- prettier-ignore -->
> [!NOTE] 注意
> **注意**提示块用于传达用户应当留意的信息。

<!-- prettier-ignore -->
> [!TIP] 提示
> **提示**提示块用于传达可选的信息，帮助用户更顺利地完成操作。

<!-- prettier-ignore -->
> [!WARNING] 警告
> **警告**提示块用于说明用户应当知晓的潜在风险。

**Markdown**

<!-- prettier-ignore -->
```markdown
> [!CAUTION]
> **Caution** callouts communicate negative potential consequences of an action.

> [!IMPORTANT]
> **Important** callouts communicate information necessary for users to succeed.

> [!NOTE]
> **Note** callouts communicate information that users should take into account.

> [!TIP]
> **Tip** callouts communicate optional information to help a user be more successful.

> [!WARNING]
> **Warning** callouts communicate potential risks user should be aware of.
```

### 旧版语法 ⚠️

以下 docsify v4 的提示块语法已被弃用，将在未来的版本中移除。

::: warning 警告
旧版的**重要**提示块已被弃用。
:::

::: tip 提示
旧版的**提示**提示块已被弃用。
:::

**Markdown**

```markdown
!> Legacy **Important** callouts are deprecated.

?> Legacy **Tip** callouts are deprecated.
```

## 链接属性

### disabled

```markdown
[link](/demo ':disabled')
```

### href

有时候我们会给链接使用其他相对路径，这时必须告诉 docsify 不需要编译这个链接。例如：

```markdown
[link](/demo/)
```

它会被编译为 `<a href="/#/demo/">link</a>`，并加载 `/demo/README.md`。但你可能想跳转到 `/demo/index.html`。

现在你可以这样做：

```markdown
[link](/demo/ ':ignore')
```

你将得到 `<a href="/demo/">link</a>` 这段 HTML。不用担心，你仍然可以为链接设置标题。

```markdown
[link](/demo/ ':ignore title')

<a href="/demo/" title="title">link</a>
```

### target

```markdown
[link](/demo ':target=_blank')
[link](/demo2 ':target=_self')
```

## 任务列表

```markdown
- [ ] foo
- bar
- [x] baz
- [] bam <~ not working
  - [ ] bim
  - [ ] lim
```

- [ ] foo
- bar
- [x] baz
- [] bam <~ not working
  - [ ] bim
  - [ ] lim

## 图片

### Class 名称

```markdown
![logo](https://docsify.js.org/_media/icon.svg ':class=someCssClass')

<!-- 多个 class 名称 -->

![logo](https://docsify.js.org/_media/icon.svg ':class=someCssClass :class=anotherCssClass')
```

### ID

```markdown
![logo](https://docsify.js.org/_media/icon.svg ':id=someCssId')
```

### 尺寸

```markdown
![logo](https://docsify.js.org/_media/icon.svg ':size=WIDTHxHEIGHT')
![logo](https://docsify.js.org/_media/icon.svg ':size=50x100')
![logo](https://docsify.js.org/_media/icon.svg ':size=100')

<!-- 支持百分比 -->

![logo](https://docsify.js.org/_media/icon.svg ':size=10%')
```

![logo](https://docsify.js.org/_media/icon.svg)
![logo](https://docsify.js.org/_media/icon.svg)
![logo](https://docsify.js.org/_media/icon.svg)

## 标题 ID

```markdown
### Hello, world! :id=hello-world
```

## Markdown + HTML

你需要在 HTML 和 Markdown 内容之间插入一个空行。
这在 details 元素中渲染 Markdown 内容时很有用。

```markdown
<details>
<summary>Self-assessment (Click to expand)</summary>

- Abc
- Abc

</details>
```

<details>
<summary>自我评估（点击展开）</summary>

- Abc
- Abc

</details>

Markdown 内容也可以被 HTML 标签包裹。

```markdown
<div style='color: red'>

- listitem
- listitem
- listitem

</div>
```

<div style='color: red'>

- listitem
- listitem
- listitem

</div>
