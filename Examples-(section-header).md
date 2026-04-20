# Other Languages

- [English](./Examples-%28section-header%29-%28EN%29)

# 重命名章节

<details>
	<summary>展开</summary>

你可以将页面中的章节名从 `Reference` 重命名为 `References`。此示例演示了 [HeadingToken](./HeadingToken) 的用法。

```ts
// Renaming a section (main)
// 包含章节 `Reference` 的页面内容
import type {HeadingToken} from "wikiparser-node";
const content = `Foo

== Reference ==
Bar`,
	root = Parser.parse(content);
for (const heading of root.querySelectorAll<HeadingToken>("heading")) {
	if (heading.innerText === "Reference") {
		heading.innerText = "References";
	}
}
assert.equal(
	root,
	`Foo

==References==
Bar`,
);
```

</details>

# 调整章节顺序

<details>
	<summary>展开</summary>

你可以将页面中名为 `Notes` 的章节放在 `References` 章节之前。此示例演示了 [`Token.prototype.sections`](./Token#sections) 和 [AstRange](./AstRange) 的用法。

```ts
// Ordering sections (main)
// 包含 `Notes` 和 `References` 章节的页面内容
import type {HeadingToken} from "wikiparser-node";
const content = `Foo

== References ==
Bar

== Notes ==
Baz`,
	root = Parser.parse(content),
	sections = root.sections()!,
	references = sections.find(
		section => section.querySelector<HeadingToken>("heading[level=2]")
			?.innerText === "References",
	),
	notes = sections.find(
		section => section.querySelector<HeadingToken>("heading[level=2]")
			?.innerText === "Notes",
	);
if (references && notes) {
	const {childNodes} = notes;
	// 必须先移除 `notes`，再将其子节点插入到 `references` 前
	notes.remove();
	references.before(...childNodes);
}
assert.equal(
	root,
	`Foo

== Notes ==
Baz
== References ==
Bar

`,
);
```

</details>

# 在第一个章节前插入 TOC

<details>
	<summary>展开</summary>

你可以在第一个章节前插入 [魔术字](https://www.mediawiki.org/wiki/Help:Magic_words#Behavior_switches) `__TOC__`。此示例演示了 [`AstNode.prototype.before`](./AstNode#before) 的用法。

```ts
// Inserting TOC before the first section (main)
// 包含章节的页面内容
import type {HeadingToken} from "wikiparser-node";
const content = `Foo

== Bar ==
Baz`,
	root = Parser.parse(content),
	heading = root.querySelector<HeadingToken>("heading");
if (heading) {
	heading.before("__TOC__\n");
}
assert.equal(
	root,
	`Foo

__TOC__
== Bar ==
Baz`,
);
```

</details>

# 获取章节的片段标识符

<details>
	<summary>展开</summary>

你可以获取页面中某个章节的片段标识符。此示例演示了 [HeadingToken](./HeadingToken) 的用法。

```ts
// Getting the URL fragment of a section (main)
// 包含章节的页面内容
import type {HeadingToken} from "wikiparser-node";
const content = `Foo

== <i>Bar</i> ==
Baz`,
	root = Parser.parse(content),
	heading = root.querySelector<HeadingToken>("heading"),
	fragment = heading && `#${heading.id}`;
assert.equal(
	fragment,
	"#Bar",
);
```

</details>
