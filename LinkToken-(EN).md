<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [innerText](#innertext)
	- [selfLink](#selflink)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)
	- [setLangLink](#setlanglink)
	- [asSelfLink](#asselflink)
	- [pipeTrick](#pipetrick)

</details>

# Other Languages

- [简体中文](./LinkToken)

# Introduction

Internal link, including interwiki link.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## innerText

<details>
	<summary>Expand</summary>

**type**: `string`  
Displayed link text.

```js
// innerText (main)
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
// selfLink (main)
var {firstChild} = Parser.parse('[[a#a]]');
assert(!firstChild.selfLink);
firstChild.selfLink = true;
assert.equal(firstChild, '[[#a]]');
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
var {firstChild: {lastChild}} = Parser.parse('[//a [[b]]]');
assert.equal(lastChild, '[[b]]');
assert.deepStrictEqual(lastChild.lint(), [
	{
		rule: 'nested-link',
		severity: 'error',
		message: 'internal link in an external link',
		startLine: 0,
		startCol: 5,
		startIndex: 5,
		endLine: 0,
		endCol: 10,
		endIndex: 10,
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
// cloneNode (main)
var {firstChild} = Parser.parse('[[a]]');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setLangLink

<details>
	<summary>Expand</summary>

**param**: `string`  
**param**: `string`  
Set inter-language link.

```js
// setLangLink (main)
var firstChild;
// Interwiki prefixes depend on the specific settings of each MediaWiki site
Parser.config = 'moegirl';
({firstChild} = Parser.parse('[[a]]'));
firstChild.setLangLink('en', 'b');
// unlike `setTarget`, this method will not automatically add ':'
assert.equal(firstChild, '[[en:b]]');
```

</details>

## asSelfLink

<details>
	<summary>Expand</summary>

**param**: `string`  
Convert the link to a self-link.

```js
// asSelfLink (main)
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
// pipeTrick (main)
var {firstChild} = Parser.parse('[[a (b)]]');
firstChild.pipeTrick();
assert.equal(firstChild, '[[a (b)|a]]');
```

</details>
