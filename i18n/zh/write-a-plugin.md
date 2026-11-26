# 编写插件

docsify 插件（Plugin）是一个函数，它可以在 Docsify 生命周期的各个阶段执行自定义 JavaScript 代码。

## 设置

可以直接把 Docsify 插件添加到 `plugins` 数组中：

```js
window.$docsify = {
  plugins: [
    function myPlugin1(hook, vm) {
      // ...
    },
    function myPlugin2(hook, vm) {
      // ...
    },
  ],
};
```

也可以把插件放在单独的文件中，然后通过标准的 `<script>` 标签「安装」：

```js
// docsify-plugin-myplugin.js

{
  function myPlugin(hook, vm) {
    // ...
  }

  // 将插件添加到 docsify 的插件数组中
  window.$docsify = window.$docsify || {};
  $docsify.plugins = [...($docsify.plugins || []), myPlugin];
}
```

```html
<script src="docsify-plugin-myplugin.js"></script>
```

## 模板

下面是一个插件模板，其中为所有可用的生命周期钩子（Hook）都预留了占位代码。

1. 复制模板
1. 按需修改 `myPlugin` 名称
1. 添加插件逻辑
1. 删除未使用的生命周期钩子
1. 将文件保存为 `docsify-plugin-[name].js`
1. 使用标准的 `<script>` 标签加载插件

```js
{
  function myPlugin(hook, vm) {
    // docsify 脚本初始化时调用一次
    hook.init(() => {
      // ...
    });

    // docsify 实例挂载到 DOM 上时调用一次
    hook.mounted(() => {
      // ...
    });

    // 每次加载页面时，在新的 Markdown 转换为 HTML 之前调用。
    // 支持异步任务（详见 beforeEach 文档）。
    hook.beforeEach(markdown => {
      // ...
      return markdown;
    });

    // 每次加载页面时，在新的 Markdown 转换为 HTML 之后调用。
    // 支持异步任务（详见 afterEach 文档）。
    hook.afterEach(html => {
      // ...
      return html;
    });

    // 每次加载页面时，在新的 HTML 添加到 DOM 之后调用
    hook.doneEach(() => {
      // ...
    });

    // 首个页面渲染完成后调用一次
    hook.ready(() => {
      // ...
    });
  }

  // 将插件添加到 docsify 的插件数组中
  window.$docsify = window.$docsify || {};
  $docsify.plugins = [myPlugin, ...($docsify.plugins || [])];
}
```

## 生命周期钩子

生命周期钩子通过传给插件函数的 `hook` 参数提供。

### init()

docsify 脚本初始化时调用一次。

```js
hook.init(() => {
  // ...
});
```

### mounted()

docsify 实例挂载到 DOM 上时调用一次。

```js
hook.mounted(() => {
  // ...
});
```

### beforeEach()

每次加载页面时，在新的 Markdown 转换为 HTML 之前调用。

```js
hook.beforeEach(markdown => {
  // ...
  return markdown;
});
```

对于异步任务，钩子函数的第二个参数是一个 `next` 回调。准备就绪后，用最终的 `markdown` 值调用这个函数。为了避免错误影响 docsify 和其他插件，请将异步代码放在 `try/catch/finally` 块中。

```js
hook.beforeEach((markdown, next) => {
  try {
    // 异步任务...
  } catch (err) {
    // ...
  } finally {
    next(markdown);
  }
});
```

### afterEach()

每次加载页面时，在新的 Markdown 转换为 HTML 之后调用。

```js
hook.afterEach(html => {
  // ...
  return html;
});
```

对于异步任务，钩子函数的第二个参数是一个 `next` 回调。准备就绪后，用最终的 `html` 值调用这个函数。为了避免错误影响 docsify 和其他插件，请将异步代码放在 `try/catch/finally` 块中。

```js
hook.afterEach((html, next) => {
  try {
    // 异步任务...
  } catch (err) {
    // ...
  } finally {
    next(html);
  }
});
```

### doneEach()

每次加载页面时，在新的 HTML 添加到 DOM 之后调用。

```js
hook.doneEach(() => {
  // ...
});
```

### ready()

首个页面渲染完成后调用一次。

```js
hook.ready(() => {
  // ...
});
```

## 小技巧

- 通过 `window.Docsify` 访问 Docsify 的方法和属性
- 通过 `vm` 参数访问当前 Docsify 实例
- 习惯使用调试器的开发者，可以将配置项 [`catchPluginErrors`](configuration#catchpluginerrors) 设为 `false`，让调试器在出错时暂停 JavaScript 执行
- 发布之前，请务必在所有支持的平台上、结合相关配置项（如果有）测试你的插件

## 示例

#### 页脚

```js
window.$docsify = {
  plugins: [
    function pageFooter(hook, vm) {
      const footer = /* html */ `
        <hr/>
        <footer>
          <span><a href="https://github.com/QingWei-Li">cinwell</a> &copy;2017.</span>
          <span>Proudly published with <a href="https://github.com/docsifyjs/docsify" target="_blank">docsify</a>.</span>
        </footer>
      `;

      hook.afterEach(html => {
        return html + footer;
      });
    },
  ],
};
```

### 编辑按钮（GitHub）

```js
window.$docsify = {
  plugins: [
    function editButton(hook, vm) {
      // 日期模板格式
      $docsify.formatUpdated = '{YYYY}/{MM}/{DD} {HH}:{mm}';

      hook.beforeEach(html => {
        const url =
          'https://github.com/docsifyjs/docsify/blob/main/docs/' +
          vm.route.file;
        const editHtml = '[📝 EDIT DOCUMENT](' + url + ')\n';

        return (
          editHtml +
          html +
          '\n----\n' +
          'Last modified {docsify-updated}' +
          editHtml
        );
      });
    },
  ],
};
```
