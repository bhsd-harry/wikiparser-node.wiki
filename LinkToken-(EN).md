<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [name](#name)
	- [link](#link)
	- [fragment](#fragment)
	- [innerText](#innertext)
	- [selfLink](#selflink)
	- [interwiki](#interwiki)
- [Methods](#methods)
	- [lint](#lint)
	- [cloneNode](#clonenode)
	- [setTarget](#settarget)
	- [setLinkText](#setlinktext)
	- [setLangLink](#setlanglink)
	- [setFragment](#setfragment)
	- [asSelfLink](#asselflink)
	- [pipeTrick](#pipetrick)

</details>

# Other Languages

- [简体中文](./LinkToken)

# Introduction

Internal link, including interwiki link.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## name

<details>
	<summary>Expand</summary>

**type**: `string`  
Normalized target page name, read-only.

```js
// name
var {firstChild} = Parser.parse('[[a]]');
assert.strictEqual(firstChild.name, 'A');
```

</details>

## link

<details>
	<summary>Expand</summary>

**type**: [`Title`](./Title-%28EN%29)  
Full link target.

```js
// name
var {firstChild} = Parser.parse('[[a]]');
assert.deepStrictEqual({...firstChild.link}, {
	valid: true,
	ns: 0,
	fragment: undefined,
	interwiki: '',
});
firstChild.link = 'b';
assert.equal(firstChild, '[[:b]]'); // auto add ':' at the beginning
```

</details>

## fragment

<details>
	<summary>Expand</summary>

**type**: `string`  

```js
// fragment
var {firstChild} = Parser.parse('[[#.7B.7D]]'); // compatible with MediaWiki-style fragment encoding
assert.strictEqual(firstChild.fragment, '{}');
firstChild.fragment = 'a';
assert.equal(firstChild, '[[#a]]');
```

</details>

## innerText

<details>
	<summary>Expand</summary>

**type**: `string`  
Displayed link text.

```js
// innerText
var {firstChild, lastChild} = Parser.parse('[[a]][[b|c]]');
assert.equal(firstChild, '[[a]]');
assert.equal(lastChild, '[[b|c]]');
assert.strictEqual(firstChild.innerText, 'a');
assert.strictEqual(lastChild.innerText, 'c');
firstChild.innerText = 'b';
assert.equal(firstChild, '[[a|b]]');
```

</details>

## selfLink

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether the link is a self-link.

```js
// selfLink
var {firstChild} = Parser.parse('[[a#a]]');
assert(!firstChild.selfLink);
firstChild.selfLink = true;
assert.equal(firstChild, '[[#a]]');
```

</details>

## interwiki

<details>
	<summary>Expand</summary>

**type**: `string`  
Interwiki prefix.

```js
// interwiki
Parser.config = 'moegirl'; // Interwiki prefixes depend on the specific settings of each MediaWiki site
var {firstChild} = Parser.parse('[[zhwp:a]]');
assert.strictEqual(firstChild.interwiki, 'zhwp');
firstChild.interwiki = 'enwp';
assert.equal(firstChild, '[[:enwp:A]]');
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
var {firstChild: {lastChild}} = Parser.parse('[//a [[%61{{lj|b}}|c|]]]');
assert.equal(lastChild, '[[%61{{lj|b}}|c|]]');
assert.deepStrictEqual(lastChild.lint(), [
	{
		rule: 'unknown-page',
		severity: 'warning',
		message: 'template in an internal link target',
		startLine: 0,
		startCol: 7,
		startIndex: 7,
		endLine: 0,
		endCol: 18,
		endIndex: 18,
	},
	{
		rule: 'url-encoding',
		severity: 'error',
		message: 'unnecessary URL encoding in an internal link',
		startLine: 0,
		startCol: 7,
		startIndex: 7,
		endLine: 0,
		endCol: 18,
		endIndex: 18,
	},
	{
		rule: 'pipe-like',
		severity: 'warning',
		message: 'additional "|" in the link text',
		startLine: 0,
		startCol: 19,
		startIndex: 19,
		endLine: 0,
		endCol: 21,
		endIndex: 21,
		suggestions: [
			{
				desc: 'escape',
				range: [19, 21],
				text: 'c&#124;'
			},
		],
	},
	{
		rule: 'nested-link',
		severity: 'error',
		message: 'internal link in an external link',
		startLine: 0,
		startCol: 5,
		startIndex: 5,
		endLine: 0,
		endCol: 23,
		endIndex: 23,
	},
]);
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// lint
var {firstChild} = Parser.parse('[[a]]');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setTarget

<details>
	<summary>Expand</summary>

**param**: `string`  
Set the target page name.

```js
// setTarget
var {firstChild} = Parser.parse('[[a]]');
firstChild.setTarget('b');
assert.equal(firstChild, '[[:b]]'); // auto add ':' at the beginning
```

</details>

## setLinkText

<details>
	<summary>Expand</summary>

**param**: `string`  
Set the displayed link text.

```js
// setLinkText
var {firstChild} = Parser.parse('[[a]]');
firstChild.setLinkText('b');
assert.equal(firstChild, '[[a|b]]');
firstChild.setLinkText('c');
assert.equal(firstChild, '[[a|c]]');
```

</details>

## setLangLink

<details>
	<summary>Expand</summary>

**param**: `string`  
**param**: `string`  
Set inter-language link.

```js
// setLangLink
Parser.config = 'moegirl'; // Interwiki prefixes depend on the specific settings of each MediaWiki site
var {firstChild} = Parser.parse('[[a]]');
firstChild.setLangLink('en', 'b');
assert.equal(firstChild, '[[en:b]]'); // unlike `setTarget`, this method will not automatically add ':'
```

</details>

## setFragment

<details>
	<summary>Expand</summary>

**param**: `string`  
Set fragment.

```js
// setFragment
var {firstChild} = Parser.parse('[[a]]');
firstChild.setFragment('b');
assert.equal(firstChild, '[[:A#b]]'); // this method will normalize the target page name
```

</details>

## asSelfLink

<details>
	<summary>Expand</summary>

**param**: `string`  
Convert the link to a self-link.

```js
// asSelfLink
var {firstChild} = Parser.parse('[[a#b]]');
firstChild.asSelfLink();
assert.equal(firstChild, '[[#b]]');
```

</details>

## pipeTrick

<details>
	<summary>Expand</summary>

Automatically generate the link text after the pipe.

```js
// pipeTrick
var {firstChild} = Parser.parse('[[a (b)]]');;
firstChild.pipeTrick();
assert.equal(firstChild, '[[a (b)|a]]');
```

</details>
