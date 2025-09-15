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

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.

# Properties

## fragment

<details>
	<summary>🌐 Expand</summary>

**type**: `string`  

```js
// fragment (print)
var {firstChild} = Parser.parse('[[a#%7B%7D]]');
assert.strictEqual(firstChild.fragment, '{}');
```

```js
// fragment (main)
var {firstChild} = Parser.parse('[[a#]]');
firstChild.fragment = undefined;
assert.equal(firstChild, '[[A]]'); // auto normalize the target page name
firstChild.fragment = 'b';
assert.equal(firstChild, '[[A#b]]');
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
Parser.config.interwiki = ['zhwp', 'enwp'];
({firstChild} = Parser.parse('[[zhwp:a#b]]'));
assert.strictEqual(firstChild.interwiki, 'zhwp');
firstChild.interwiki = 'enwp';
assert.equal(firstChild, '[[enwp:A#b]]');
```

</details>

## link

<details>
	<summary>✅ Expand</summary>

**type**: [`Title`](./Title-%28EN%29)  
Full link target.

```js
// link
var {firstChild: {link}} = Parser.parse('[[a]]');
assert.strictEqual(link.title, 'A');
```

```js
// link (main)
var {firstChild} = Parser.parse('[[a]]');
firstChild.link = 'file:b';
assert.equal(firstChild, '[[:file:b]]'); // auto add ':' at the beginning
assert.strictEqual(firstChild.name, 'File:B');

({firstChild} = Parser.parse('[[category:c]]'));
firstChild.link = 'category:d';
assert.equal(firstChild, '[[category:d]]');
assert.strictEqual(firstChild.name, 'Category:D');
```

</details>

## name

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Normalized target page name, read-only.

```js
// name
var {firstChild} = Parser.parse('[[category:a b]]');
assert.strictEqual(firstChild.name, 'Category:A_b');
```

</details>

# Methods

## cloneNode

<details>
	<summary>Expand</summary>

**param**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {firstChild} = Parser.parse('[[a|b]]');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## json

<details>
	<summary>🌐 Expand</summary>

Save the syntax tree as JSON.

```js
// json
var root = Parser.parse('#redirect [[c#d]]\n[[a#b]]'),
	target = root.querySelector('redirect-target'),
	{lastChild} = root;
assert.equal(target, '[[c#d]]');
assert.deepStrictEqual(target.json(), {
	range: [10, 17],
	type: 'redirect-target',
	name: 'C',
	fragment: 'd',
	childNodes: [
		{
			range: [12, 15],
			type: 'link-target',
			childNodes: [
				{
					range: [12, 15],
					data: 'c#d',
				},
			],
		},
	],
});
assert.equal(lastChild, '[[a#b]]');
assert.deepStrictEqual(lastChild.json(), {
	range: [18, 25],
	type: 'link',
	name: 'A',
	fragment: 'b',
	childNodes: [
		{
			range: [20, 23],
			type: 'link-target',
			childNodes: [
				{
					range: [20, 23],
					data: 'a#b',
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
assert.deepStrictEqual(Parser.parse('[[{{x}}]]').firstChild.lint(), [
	{
		rule: 'unknown-page',
		severity: 'warning',
		message: 'template in an internal link target',
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 7,
		endIndex: 7,
	},
]);
assert.deepStrictEqual(Parser.parse('[[%3F]]').firstChild.lint(), [
	{
		rule: 'url-encoding',
		severity: 'warning',
		message: 'unnecessary percent-encoding in an internal link',
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 5,
		endIndex: 5,
		fix: {
			desc: 'decode',
			range: [2, 5],
			text: '?',
		},
	},
]);
assert.deepStrictEqual(Parser.parse('[[a|A|]]').firstChild.lint(), [
	{
		rule: 'pipe-like',
		severity: 'warning',
		message: 'additional "|" in the link text',
		startLine: 0,
		startCol: 4,
		startIndex: 4,
		endLine: 0,
		endCol: 6,
		endIndex: 6,
		suggestions: [
			{
				desc: 'escape',
				range: [4, 6],
				text: 'A&#124;',
			},
		],
	},
]);
assert.deepStrictEqual(Parser.parse('[[category:a#b]]').firstChild.lint(), [
	{
		rule: 'no-ignored',
		severity: 'warning',
		message: 'useless fragment',
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
		fix: {
			range: [12, 14],
			text: '',
			desc: 'remove',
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
// print
var {firstChild} = Parser.parse('[[a#b|b]]');
assert.equal(
	firstChild.print(),
	`<span class="wpb-link">[[<span class="wpb-link-target">a#b</span>|<span class="wpb-link-text">b</span>]]</span>`,
);
```

</details>

## setFragment

<details>
	<summary>Expand</summary>

**param**: `string`  
Set fragment.

```js
// setFragment (main)
var {firstChild} = Parser.parse('[[a#a]]');
firstChild.setFragment();
// this method will normalize the target page name
assert.equal(firstChild, '[[A]]');
firstChild.setFragment(']');
assert.equal(firstChild, '[[A#%5D]]');
```

</details>

## setLinkText

<details>
	<summary>Expand</summary>

**param**: `string`  
Set the displayed link text.

```js
// setLinkText (main)
var {firstChild} = Parser.parse('[[a|a]]');
firstChild.setLinkText();
assert.equal(firstChild, '[[a]]');
firstChild.setLinkText('{{b}}');
assert.equal(firstChild, '[[a|{{b}}]]');
assert.ok(firstChild.querySelector('template#Template:B'));
firstChild.setLinkText('c');
assert.equal(firstChild, '[[a|c]]');
```

</details>

## setTarget

<details>
	<summary>Expand</summary>

**param**: `string`  
Set the target page name.

```js
// setTarget (main)
var {firstChild} = Parser.parse('[[a]]');
firstChild.setTarget('b');
assert.equal(firstChild, '[[b]]');
firstChild.setTarget('<!---->category:c');
// auto add ':' at the beginning
assert.equal(firstChild, '[[:<!---->category:c]]');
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
Parser.config.interwiki = ['mw'];
assert.strictEqual(
	Parser.parse('[[mw:"| c ]]').firstChild.toHtml(),
	'<a class="extiw" href="/wiki/mw%3A%22" title="mw:&quot;"> c </a>',
);
assert.strictEqual(
	Parser.parse('[[ #< ]]').firstChild.toHtml(),
	'<a href="#%3C">#&lt; </a>',
);
assert.strictEqual(
	Parser.parse('[[ media : a ]]').firstChild.toHtml(),
	'<a href="/wiki/Media%3AA" title="A">media : a </a>',
);
assert.strictEqual(
	Parser.parse('[[category:a]]').firstChild.toHtml(),
	'',
);
```

</details>
