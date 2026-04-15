# Other Languages

- [简体中文](./Examples-%28tag%29)

# Removing bolding from section headers

<details>
	<summary>Expand</summary>

You can remove bolding from section headers in the content of a page. This example demonstrates the use of [`AstNode.prototype.remove`](./AstNode-(EN)#remove).

```js
// Removing bolding from section headers (main)
// The content of a page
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

# Replacing the syntaxhighlight language

<details>
	<summary>Expand</summary>

You can replace the `lang` attribute of `<syntaxhighlight>` tags from `moin` to `wikitext` in the content of a page. This example demonstrates the use of [ExtToken](./ExtToken-(EN)).

```js
// Replacing the syntaxhighlight language (main)
// The content of a page containing `<syntaxhighlight>` tags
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

# Fixing invalid self-closing tags

<details>
	<summary>Expand</summary>

You can easily fix invalid self-closing tags in the content of a page using [`HtmlToken.prototype.fix`](./HtmlToken-(EN)#fix).

```js
// Replacing the syntaxhighlight language (main)
// The content of a page containing invalid self-closing tags
var content = '<div>Foo<div/>',
	root = Parser.parse(content);
for (const html of root.querySelectorAll('html[selfClosing]')) {
	try {
		// May throw if it cannot be automatically fixed
		html.fix();
	} catch {}
}
assert.equal(
	root,
	'<div>Foo</div>',
);
```

</details>
