# Other Languages

- [English](./Examples-%28list%29-%28EN%29)

# 增加列表项的缩进

<details>
	<summary>展开</summary>

你可以在页面中增加定义列表的缩进。此示例演示了 [ListToken](./ListToken) 的用法。

```ts
// Increasing indentation of list items (main)
// 包含定义列表的页面内容
import type {ListToken} from "wikiparser-node";
const content = `: Foo
:: Bar`,
	root = Parser.parse(content);
for (const list of root.querySelectorAll<ListToken>("list")) {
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

# 将定义项转换为章节标题

<details>
	<summary>展开</summary>

你可以在页面中将定义项转换为章节标题。此示例演示了 [`Token.prototype.buildLists`](./Token#buildlists) 和 [ListToken](./ListToken) 的用法。

```ts
// Converting definition terms to section headers (main)
// 包含定义项的页面内容
import type {ListToken, HeadingToken, DdToken} from "wikiparser-node";
const content = `== Foo ==
; Bar
Baz`,
	root = Parser.parse(content);
root.buildLists();
const sections = root.sections()!;
for (const dt of root.querySelectorAll<ListToken>("root > list")) {
	const {nextSibling} = dt;
	if (
		dt.ul || dt.ol || dt.dd
		|| nextSibling?.type !== "list-range"
		|| !nextSibling.text().trim()
		// 不是孤立的定义项
		|| nextSibling.nextSibling?.is<DdToken>("dd")
		|| nextSibling.nextSibling?.text() === "\n"
		&& nextSibling.nextSibling.nextSibling?.type === "list"
	) {
		continue;
	}
	const level = sections.findLast(
		({childNodes}) => childNodes.includes(dt),
	)?.querySelector<HeadingToken>("heading")?.level;
	if (level) {
		const title = nextSibling.text().trim(),
			equals = "=".repeat(level + 1);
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
