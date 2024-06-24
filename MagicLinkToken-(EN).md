<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [link ✅](#link)
	- [protocol](#protocol)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)
	- [getUrl](#geturl)
	- [setTarget](#settarget)
	- [isParamValue](#isparamvalue)
	- [escape](#escape)

</details>

# Other Languages

- [简体中文](./MagicLinkToken)

# Introduction

Free external link.

All of the following properties and methods are not available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## innerText

<details>
	<summary>✅ Expand</summary>

*version added: 1.10.0*

**type**: `string`  
Link text, read-only.

```js
// innerText
var {firstChild} = Parser.parse('ftp://a');
assert.strictEqual(firstChild.innerText, 'ftp://a');
```

</details>

## link

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The external link.

```js
// link
var {firstChild} = Parser.parse('ftp://a');
assert.strictEqual(firstChild.link, 'ftp://a');
firstChild.link = 'https://b';
assert.equal(firstChild, 'https://b');
```

</details>

## protocol

<details>
	<summary>Expand</summary>

**type**: `string`  
Protocol of the external link.

```js
// protocol (main)
var {firstChild} = Parser.parse('ftp://a');
assert.strictEqual(firstChild.protocol, 'ftp://');
firstChild.protocol = 'https://';
assert.equal(firstChild, 'https://a');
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
var {firstChild} = Parser.parse('http://a。b');
assert.equal(firstChild, 'http://a。b');
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: 'unterminated-url',
		severity: 'warning',
		message: 'full-width punctuation in URL',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 10,
		endIndex: 10,
		suggestions: [
			{
				desc: 'whitespace',
				range: [8, 8],
				text: ' ',
			},
			{
				desc: 'escape',
				range: [8, 9],
				text: '%E3%80%82',
			},
		],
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
var {firstChild} = Parser.parse('http://a');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## getUrl

<details>
	<summary>Expand</summary>

**returns**: `URL`  
Get the URL object.

```js
// getUrl (main)
var {firstChild} = Parser.parse('http://a');
assert.deepStrictEqual(firstChild.getUrl(), new URL('http://a/'));
```

</details>

## setTarget

<details>
	<summary>Expand</summary>

**param**: `string | URL` URL, contains the protocol  
Set the target of the external link.

```js
// setTarget (main)
var {firstChild} = Parser.parse('http://a');
firstChild.setTarget('https://b');
assert.equal(firstChild, 'https://b');
```

</details>

## isParamValue

<details>
	<summary>Expand</summary>

**returns**: `boolean`  
Whether it is a template or magic word parameter.

```js
// isParamValue (main)
var link = Parser.parse('{{a|http://a}}').querySelector('free-ext-link');
assert.equal(link, 'http://a');
assert(link.isParamValue());
```

</details>

## escape

<details>
	<summary>Expand</summary>

*version added: 1.1.4*

Escape `=`.

```js
// escape (main)
var {firstChild} = Parser.parse('http://a/b?c=');
assert.equal(firstChild, 'http://a/b?c=');
firstChild.escape();
assert.equal(firstChild, 'http://a/b?c{{=}}');
```

</details>
