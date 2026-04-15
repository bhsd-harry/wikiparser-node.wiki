# Renaming a section

<details>
	<summary>Expand</summary>

You can rename a section from `Reference` to `References` in the content of a page. This example demonstrates the use of [HeadingToken](./HeadingToken-%28EN%29).

```js
// Renaming a section (main)
// The content of a page containing a section named `Reference`
var content = `Foo

== Reference ==
Bar`,
	root = Parser.parse(content);
for (const heading of root.querySelectorAll('heading')) {
	if (heading.innerText === 'Reference') {
		heading.innerText = 'References';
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

You can put the section named `Notes` before the section named `References` in the content of a page. This example demonstrates the use of [`Token.prototype.sections`](./Token-%28EN%29#sections) and [AstRange](./AstRange-%28EN%29).

```js
// Ordering sections (main)
// The content of a page containing sections `Notes` and `References`
var content = `Foo

== References ==
Bar

== Notes ==
Baz`,
	root = Parser.parse(content),
	sections = root.sections(),
	references = sections.find(
		section => section.querySelector('heading[level=2]')?.innerText
			=== 'References',
	),
	notes = sections.find(
		section => section.querySelector('heading[level=2]')?.innerText
			=== 'Notes',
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

You can insert the [magic word](https://www.mediawiki.org/wiki/Help:Magic_words#Behavior_switches) `__TOC__` before the first section. This example demonstrates the use of [`AstNode.prototype.before`](./AstNode-%28EN%29#before).

```js
// Inserting TOC before the first section (main)
// The content of a page containing a section
var content = `Foo

== Bar ==
Baz`,
	root = Parser.parse(content),
	heading = root.querySelector('heading');
if (heading) {
	heading.before('__TOC__\n');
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

# Getting the hash of a section

<details>
	<summary>Expand</summary>

You can get the hash of a section in the content of a page. This example demonstrates the use of [HeadingToken](./HeadingToken-%28EN%29).

```js
// Getting the hash of a section (main)
// The content of a page containing a section
var content = `Foo

== <i>Bar</i> ==
Baz`,
	root = Parser.parse(content),
	heading = root.querySelector('heading'),
	hash = heading && `#${heading.id}`;
assert.equal(
	hash,
	'#Bar',
);
```

</details>
