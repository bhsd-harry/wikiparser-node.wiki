<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [fragment 🌐](#fragment)
	- [interwiki](#interwiki)
	- [link ✅](#link)
	- [name ✅](#name)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [json 🌐](#json)
	- [lint ✅](#lint)
	- [print 🌐](#print)
	- [setFragment](#setfragment)
	- [setLinkText](#setlinktext)
	- [setTarget](#settarget)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [简体中文](./LinkBaseToken)

# Introduction

The parent class of [CategoryToken](./CategoryToken-%28EN%29), [FileToken](./FileToken-%28EN%29), [LinkToken](./LinkToken-%28EN%29) and [RedirectTargetToken](./RedirectTargetToken-%28EN%29). This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## fragment

<details>
	<summary>🌐 Expand</summary>

**type**: `string`  
Fragment (anchor) of the target page. Read-only in the [Browser](./Home-%28EN%29#browser-compatible) version.

```js
// fragment (print)
var {
	firstChild,
	lastChild,
} = Parser.parse("[[a#%7B%7D]][[b]]");
assert.strictEqual(firstChild.fragment, "{}");
assert.strictEqual(lastChild.fragment, undefined);
```

```js
// fragment (main)
var {firstChild} = Parser.parse("[[a#]]");
firstChild.fragment = undefined;
assert.equal(firstChild, "[[A]]"); // auto normalize the target page name
firstChild.fragment = "b";
assert.equal(firstChild, "[[A#b]]");
```

</details>

## interwiki

<details>
	<summary>Expand</summary>

**type**: `string`  
Interwiki prefix.

```js
// interwiki (main)
var firstChild;
Parser.getConfig();
Parser.config.interwiki = ["zhwp", "enwp"];
({firstChild} = Parser.parse("[[zhwp:a#b]]"));
assert.strictEqual(firstChild.interwiki, "zhwp");
firstChild.interwiki = "enwp";
assert.equal(firstChild, "[[enwp:A#b]]");
```

</details>

## link

<details>
	<summary>✅ Expand</summary>

**type**: [`Title`](./Title-%28EN%29)  
Full link target. Read-only in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.

```js
// link
var {firstChild: {link}} = Parser.parse("[[a]]");
assert.deepStrictEqual(
	link,
	Parser.normalizeTitle("A"),
);
```

```js
// link (main)
var {firstChild} = Parser.parse("[[a]]");
firstChild.link = "file:b";
assert.equal(firstChild, "[[:file:b]]"); // auto add ':' at the beginning

({firstChild} = Parser.parse("[[category:c]]"));
firstChild.link = "category:d";
assert.equal(firstChild, "[[category:d]]");
```

</details>

## name

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Normalized target page name, read-only.

```js
// name
var {firstChild} = Parser.parse("[[category:a b]]");
assert.strictEqual(firstChild.name, "Category:A_b");
```

</details>

# Methods

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var link = Parser.parse("[[a|b]]").firstChild;
assert.deepStrictEqual(link.cloneNode(), link);

link = Parser.parse("[[category:a|b]]").firstChild;
assert.deepStrictEqual(link.cloneNode(), link);

link = Parser.parse("#redirect [[a#b]]").querySelector("redirect-target");
assert.equal(link, "[[a#b]]");
assert.deepStrictEqual(link.cloneNode(), link);

link = Parser.parse("[[file:a|thumb|b|link=c]]").firstChild;
assert.deepStrictEqual(link.cloneNode(), link);
```

</details>

## json

<details>
	<summary>🌐 Expand</summary>

Save the syntax tree as JSON.

```js
// json (print)
var root = Parser.parse("#redirect [[c#d]]"),
	target = root.querySelector("redirect-target");
assert.equal(target, "[[c#d]]");
assert.deepStrictEqual(target.json(), {
	range: [10, 17],
	type: "redirect-target",
	name: "C",
	fragment: "d",
	childNodes: [
		{
			range: [12, 15],
			type: "link-target",
			childNodes: [
				{
					range: [12, 15],
					data: "c#d",
				},
			],
		},
	],
});
```

</details>

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
assert.deepStrictEqual(Parser.parse("[[{{x}}]]").firstChild.lint(), [
	{
		rule: "unknown-page",
		severity: "warning",
		message: "template in an internal link target",
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 7,
		endIndex: 7,
	},
]);
assert.deepStrictEqual(Parser.parse("[[%3F]]").firstChild.lint(), [
	{
		rule: "url-encoding",
		severity: "warning",
		message: "unnecessary percent-encoding in an internal link",
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 5,
		endIndex: 5,
		fix: {
			desc: "decode",
			range: [2, 5],
			text: "?",
		},
	},
]);
assert.deepStrictEqual(Parser.parse("[[a|A|]]").firstChild.lint(), [
	{
		rule: "pipe-like",
		severity: "warning",
		message: 'additional "|" in the link text',
		startLine: 0,
		startCol: 4,
		startIndex: 4,
		endLine: 0,
		endCol: 6,
		endIndex: 6,
		suggestions: [
			{
				desc: "escape",
				range: [4, 6],
				text: "A&#124;",
			},
		],
	},
]);
assert.deepStrictEqual(Parser.parse("[[category:a#b]]").firstChild.lint(), [
	{
		rule: "no-ignored",
		severity: "warning",
		message: "useless fragment",
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
		fix: {
			range: [12, 14],
			text: "",
			desc: "remove",
		},
	},
]);
```

</details>

## print

<details>
	<summary>🌐 Expand</summary>

**returns**: `string`  
Output in HTML format.

```js
// print (print)
var {firstChild} = Parser.parse("[[a#b|b]]");
assert.equal(
	firstChild.print(),
	`<span class="wpb-link">[[<span class="wpb-link-target">a#b</span>|<span class="wpb-link-text">b</span>]]</span>`,
);
```

</details>

## setFragment

<details>
	<summary>Expand</summary>

**param**: `string` new fragment  
Set fragment.

```js
// setFragment (main)
var {firstChild} = Parser.parse("[[a#a]]");
firstChild.setFragment();
// this method will normalize the target page name
assert.equal(firstChild, "[[A]]");
firstChild.setFragment("]");
assert.equal(firstChild, "[[A#%5D]]");
```

</details>

## setLinkText

<details>
	<summary>Expand</summary>

**param**: `string` new link text  
Set the displayed link text.

```js
// setLinkText (main)
var {firstChild} = Parser.parse("[[a|a]]");
firstChild.setLinkText();
assert.equal(firstChild, "[[a]]");
firstChild.setLinkText("''b''");
assert.equal(firstChild, "[[a|''b'']]");
assert.ok(firstChild.querySelector("quote"));
firstChild.setLinkText("-{c}-");
assert.equal(firstChild, "[[a|-{c}-]]");
assert.ok(firstChild.querySelector("converter"));
```

</details>

## setTarget

<details>
	<summary>Expand</summary>

**param**: `string` new target page name  
Set the target page name.

```js
// setTarget (main)
var {firstChild} = Parser.parse("[[a]]");
firstChild.setTarget("b");
assert.equal(firstChild, "[[b]]");
firstChild.setTarget("<!---->category:c");
// auto add ':' at the beginning
assert.equal(firstChild, "[[:<!---->category:c]]");
```

</details>

## toHtml

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**returns**: `string`  
Convert to HTML.

```js
// toHtml (main)
Parser.getConfig();
Parser.config.interwiki = ["mw"];
assert.strictEqual(
	Parser.parse('[[mw:"| c ]]').firstChild.toHtml(),
	'<a class="extiw" href="/wiki/mw%3A%22" title="mw:&quot;"> c </a>',
);
assert.strictEqual(
	Parser.parse("[[ #< ]]").firstChild.toHtml(),
	'<a href="#%3C">#&lt; </a>',
);
assert.strictEqual(
	Parser.parse("[[ media : a ]]").firstChild.toHtml(),
	'<a href="/wiki/Media%3AA" class="internal" title="A">media : a </a>',
);
assert.strictEqual(
	Parser.parse("[[category:a]]").firstChild.toHtml(),
	"",
);
```

</details>
