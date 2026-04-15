# Other Languages

- [English](./Examples-%28tag%29-%28EN%29)

# 移除章节标题的加粗标签

<details>
	<summary>展开</summary>

你可以移除页面中章节标题的加粗标签。此示例演示了 [`AstNode.prototype.remove`](./AstNode#remove) 的用法。

```js
// Removing bolding from section headers (main)
// 页面内容
var content = `Foo

== <b>Bar</b> ==

=== <strong>Baz</strong> ===`,
	root = Parser.parse(content),
	boldings = root.querySelectorAll('heading-title > html:is(#b, #strong)');
for (const html of boldings) {
	html.remove();
}
assert.equal(
	root,
	`Foo

== Bar ==

=== Baz ===`,
);
```

</details>

# 替换 syntaxhighlight 的语言属性

<details>
	<summary>展开</summary>

你可以将页面中 `<syntaxhighlight>` 标签的 `lang` 属性从 `moin` 替换为 `wikitext`。此示例演示了 [ExtToken](./ExtToken) 的用法。

```js
// Replacing the syntaxhighlight language (main)
// 包含 `<syntaxhighlight>` 标签的页面内容
var content = `<syntaxhighlight lang="moin">
Foo
</syntaxhighlight>`,
	root = Parser.parse(content);
for (const ext of root.querySelectorAll('ext#syntaxhighlight[lang=moin]')) {
	ext.setAttr('lang', 'wikitext');
}
assert.equal(
	root,
	`<syntaxhighlight lang="wikitext">
Foo
</syntaxhighlight>`,
);
```

</details>

# 修复无效的自封闭标签

<details>
	<summary>展开</summary>

你可以使用 [`HtmlToken.prototype.fix`](./HtmlToken#fix) 轻松修复页面中的无效自封闭标签。

```js
// Replacing the syntaxhighlight language (main)
// 包含无效自封闭标签的页面内容
var content = '<div>Foo<div/>',
	root = Parser.parse(content);
for (const html of root.querySelectorAll('html[selfClosing]')) {
	try {
		// 如果无法自动修复可能会抛出错误
		html.fix();
	} catch {}
}
assert.equal(
	root,
	'<div>Foo</div>',
);
```

</details>
