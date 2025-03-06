<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [type ✅](#type)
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

Internal link, including interwiki link. This class inherits all the properties and methods of the [LinkBaseToken](./LinkBaseToken-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## type

<details>
	<summary>✅ Expand</summary>

**type**: `'link'`  

```js
// type
var {firstChild} = Parser.parse('[[:category:a]]');
assert.strictEqual(firstChild.type, 'link');
```

</details>

## innerText

<details>
	<summary>Expand</summary>

**type**: `string`  
Displayed link text.

```js
// innerText (main)
var {firstChild, lastChild} = Parser.parse('[[ : %3f ]][[b| c ]]');
assert.equal(firstChild, '[[ : %3f ]]');
assert.equal(lastChild, '[[b| c ]]');
assert.strictEqual(firstChild.innerText, ' ? ');
assert.strictEqual(lastChild.innerText, ' c ');
firstChild.innerText = 'd';
assert.equal(firstChild, '[[ : %3f |d]]');
```

</details>

## selfLink

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether the link is a self-link.

```js
// selfLink (main)
var {firstChild, lastChild} = Parser.parse('[[a#a]][[##]]');
assert.equal(firstChild, '[[a#a]]');
assert.equal(lastChild, '[[##]]');
assert.ok(!firstChild.selfLink);
assert.ok(lastChild.selfLink);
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
var link = Parser.parse('[//a [[b]]]').querySelector('link');
assert.equal(link, '[[b]]');
assert.deepStrictEqual(link.lint(), [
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
var {firstChild} = Parser.parse('[[a#b|c]]');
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
Parser.getConfig();
Parser.config.interwiki.push('en');
({firstChild} = Parser.parse('[[a]]'));
firstChild.setLangLink('en', 'b#c');
assert.equal(firstChild, '[[en:b#c]]');
firstChild.setLangLink('en', ':file:d');
assert.equal(firstChild, '[[en:file:d]]');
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
firstChild.asSelfLink('[');
assert.equal(firstChild, '[[#%5B]]');
```

</details>

## pipeTrick

<details>
	<summary>Expand</summary>

Automatically generate the link text after the pipe.

```js
// pipeTrick (main)
var {children: [a, b, c, d]} = Parser.parse(`[[:file: a  (a)]]
[[:user: b  （b）]]
[[:talk: c (c), c]]
[[:help: d  (d) ]]`);
assert.equal(a, '[[:file: a  (a)]]');
assert.equal(b, '[[:user: b  （b）]]');
assert.equal(c, '[[:talk: c (c), c]]');
assert.equal(d, '[[:help: d  (d) ]]');
a.pipeTrick();
assert.equal(a, '[[:file: a  (a)| a ]]');
b.pipeTrick();
assert.equal(b, '[[:user: b  （b）| b ]]');
c.pipeTrick();
assert.equal(c, '[[:talk: c (c), c| c]]');
d.pipeTrick();
assert.equal(d.toString(), '[[:help: d  (d) | d  (d) ]]');
```

</details>
