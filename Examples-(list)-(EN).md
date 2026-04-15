# Other Languages

- [简体中文](./Examples-%28list%29)

# Increasing indentation of list items

<details>
	<summary>Expand</summary>

You can increase the indentation of a definition list in the content of a page. This example demonstrates the use of [ListToken](./ListToken-(EN)).

```js
// Increasing indentation of list items (main)
// The content of a page containing a definition list
var content = `: Foo
:: Bar`,
	root = Parser.parse(content);
for (const list of root.querySelectorAll('list')) {
	if (!list.ul && !list.ol && !list.dt) {
		list.indent++;
	}
}
assert.equal(
	root,
	`::Foo
:::Bar`,
);
```

</details>

# Converting definition terms to section headers

<details>
	<summary>Expand</summary>

You can convert definition terms to section headers in the content of a page. This example demonstrates the use of [`Token.prototype.buildLists`](./Token-(EN)#buildlists) and [ListToken](./ListToken-(EN)).

```js
// Converting definition terms to section headers (main)
// The content of a page containing definition terms
var content = `== Foo ==
; Bar
Baz`,
	root = Parser.parse(content);
root.buildLists();
var sections = root.sections();
for (const dt of root.querySelectorAll('root > list')) {
	const {nextSibling} = dt;
	if (
		dt.ul || dt.ol || dt.dl
		|| nextSibling?.type !== 'list-range'
		|| !nextSibling.text().trim()
		// Not a lonely definition term
		|| nextSibling.nextSibling?.type === 'dd'
		|| nextSibling.nextSibling?.text() === '\n'
		&& nextSibling.nextSibling.nextSibling?.type === 'list'
	) {
		continue;
	}
	const level = sections.findLast(
		({childNodes}) => childNodes.includes(dt),
	)?.querySelector('heading')?.level;
	if (level) {
		const title = nextSibling.text().trim(),
			equals = '='.repeat(level + 1);
		nextSibling.remove();
		dt.replaceWith(`${equals} ${title} ${equals}`);
	}
}
assert.equal(
	root,
	`== Foo ==
=== Bar ===
Baz`,
);
```

</details>
