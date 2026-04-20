# Other Languages

- [简体中文](./Examples-%28section-header%29)

# Renaming a section

<details>
	<summary>Expand</summary>

You can rename a section from `Reference` to `References` in the content of a page. This example demonstrates the use of [HeadingToken](./HeadingToken-(EN)).

```ts
// Renaming a section (main)
// The content of a page containing a section named `Reference`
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

# Ordering sections

<details>
	<summary>Expand</summary>

You can put the section named `Notes` before the section named `References` in the content of a page. This example demonstrates the use of [`Token.prototype.sections`](./Token-(EN)#sections) and [AstRange](./AstRange-(EN)).

```ts
// Ordering sections (main)
// The content of a page containing sections `Notes` and `References`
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
	// Must remove `notes` before inserting its children before `references`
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

# Inserting TOC before the first section

<details>
	<summary>Expand</summary>

You can insert the [magic word](https://www.mediawiki.org/wiki/Help:Magic_words#Behavior_switches) `__TOC__` before the first section. This example demonstrates the use of [`AstNode.prototype.before`](./AstNode-(EN)#before).

```ts
// Inserting TOC before the first section (main)
// The content of a page containing a section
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

# Getting the URL fragment of a section

<details>
	<summary>Expand</summary>

You can get the URL fragment of a section in the content of a page. This example demonstrates the use of [HeadingToken](./HeadingToken-(EN)).

```ts
// Getting the URL fragment of a section (main)
// The content of a page containing a section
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
