<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [name ✅](#name)
	- [link ✅](#link)
	- [fragment 🌐](#fragment)
	- [interwiki](#interwiki)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [print 🌐](#print)
	- [json 🌐](#json)
	- [setTarget](#settarget)
	- [setFragment](#setfragment)
	- [setLinkText](#setlinktext)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [简体中文](./LinkBaseToken)

# Introduction

The parent class of [CategoryToken](./CategoryToken-%28EN%29), [FileToken](./FileToken-%28EN%29), [LinkToken](./LinkToken-%28EN%29) and [RedirectTargetToken](./RedirectTargetToken-%28EN%29). This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.

# Properties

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
var {firstChild} = Parser.parse('[[a#%7B%7D]]');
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
// Interwiki prefixes depend on the specific settings of each MediaWiki site
Parser.config = 'moegirl';
Parser.getConfig();
Parser.config.interwiki.push('zhwp', 'enwp');
({firstChild} = Parser.parse('[[zhwp:a#b]]'));
assert.strictEqual(firstChild.interwiki, 'zhwp');
firstChild.interwiki = 'enwp';
assert.equal(firstChild, '[[enwp:A#b]]');
```

</details>

# Methods

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var {firstChild} = Parser.parse('[[category:%61{{lj|a}}#b|c|]]');
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: 'unknown-page',
		severity: 'warning',
		message: 'template in an internal link target',
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 24,
		endIndex: 24,
	},
	{
		rule: 'url-encoding',
		severity: 'error',
		message: 'unnecessary URL encoding in an internal link',
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 24,
		endIndex: 24,
		suggestions: [
			{
				desc: 'decode',
				range: [2, 24],
				text: 'category:a{{lj|a}}#b',
			},
		],
	},
	{
		rule: 'pipe-like',
		severity: 'warning',
		message: 'additional "|" in the link text',
		startLine: 0,
		startCol: 25,
		startIndex: 25,
		endLine: 0,
		endCol: 27,
		endIndex: 27,
		suggestions: [
			{
				desc: 'escape',
				range: [25, 27],
				text: 'c&#124;',
			},
		],
	},
	{
		rule: 'no-ignored',
		severity: 'error',
		message: 'useless fragment',
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 24,
		endIndex: 24,
		fix: {
			range: [22, 24],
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

## json

<details>
	<summary>🌐 Expand</summary>

Save the syntax tree as JSON.

```js
// json
var {lastChild} = Parser.parse(' [[a#b]]');
assert.deepStrictEqual(lastChild.json(), {
	range: [1, 8],
	type: 'link',
	name: 'A',
	fragment: 'b',
	childNodes: [
		{
			range: [3, 6],
			type: 'link-target',
			childNodes: [
				{
					range: [3, 6],
					data: 'a#b',
				},
			],
		},
	],
});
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
firstChild.setTarget('category:c');
assert.equal(firstChild, '[[:category:c]]'); // auto add ':' at the beginning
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
firstChild.setFragment('b');
assert.equal(firstChild, '[[A#b]]');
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

## toHtml

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**returns**: `string`  
Convert to HTML.

```js
// toHtml (main)
var firstChild, lastChild;
Parser.config = 'enwiki';
Parser.getConfig();
Parser.config.interwiki.push('mw');
({firstChild, lastChild} = Parser.parse('[[mw:"?| c ]][[ #< ]]'));
assert.strictEqual(
	firstChild.toHtml(),
	'<a class="extiw" href="/wiki/mw%3A%22%3F" title="mw:&quot;?"> c </a>',
);
assert.strictEqual(
	lastChild.toHtml(),
	'<a href="#%3C">#&lt; </a>',
);
```

</details>
