<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [type ✅](#type)
	- [data ✅](#data)
	- [length](#length)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [print 🌐](#print)
	- [replaceData](#replacedata)
	- [cloneNode](#clonenode)
	- [appendData](#appenddata)
	- [deleteData](#deletedata)
	- [insertData](#insertdata)
	- [substringData](#substringdata)
	- [splitText](#splittext)
	- [escape](#escape)

</details>

# Other Languages

- [简体中文](./AstText)

# Introduction

Text nodes that inherit the properties and methods of [AstNode](./AstNode-%28EN%29). Modeled after the [Text](https://developer.mozilla.org/en-US/docs/Web/API/Text) class, the properties and methods are also very similar to the Text class.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.

# Properties

## type

<details>
	<summary>✅ Expand</summary>

**type**: `'text'`  
Read-only. The text node type is always `'text'`. Conversely, `type: 'text'` must correspond to a text node.

```js
// type
var {firstChild} = Parser.parse('a');
assert.strictEqual(firstChild.type, 'text');
```

</details>

## data

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The text content of the node, read-only.

```js
// data
var {firstChild} = Parser.parse('a');
assert.strictEqual(firstChild.data, 'a');
```

</details>

## length

<details>
	<summary>Expand</summary>

**type**: `number`  
The length of the text content, read-only.

```js
// length (main)
var {firstChild} = Parser.parse('a');
assert.strictEqual(firstChild.length, 1);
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
var {firstChild} = Parser.parse('{{[[<div');
assert.equal(firstChild, '{{[[<div');
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: 'lonely-bracket',
		severity: 'error',
		message: 'lonely "{"',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 2,
		endIndex: 2,
	},
	{
		rule: 'lonely-bracket',
		severity: 'error',
		message: 'lonely "["',
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 4,
		endIndex: 4,
	},
	{
		rule: 'tag-like',
		severity: 'warning',
		message: 'lonely "<"',
		startLine: 0,
		startCol: 4,
		startIndex: 4,
		endLine: 0,
		endCol: 8,
		endIndex: 8,
		suggestions: [
			{
				desc: 'escape',
				range: [4, 5],
				text: '&lt;',
			},
		],
	},
]);
```

</details>

## print

<details>
	<summary>🌐 Expand</summary>

Print the text node in HTML format.

```js
// print
var {firstChild} = Parser.parse('&<>');
assert.equal(firstChild.print(), '&amp;&lt;&gt;');
```

</details>

## replaceData

<details>
	<summary>✅ Expand</summary>

**param**: `string` String to replace  
Replace the string.

```js
// replaceData
var {firstChild} = Parser.parse('a');
firstChild.replaceData('b');
assert.equal(firstChild, 'b');
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Clone the node.

```js
// cloneNode (main)
var {firstChild} = Parser.parse('a');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## appendData

<details>
	<summary>Expand</summary>

**param**: `string` String to append  
Append the string to the end.

```js
// appendData (main)
var {firstChild} = Parser.parse('a');
firstChild.appendData('b');
assert.equal(firstChild, 'ab');
```

</details>

## deleteData

<details>
	<summary>Expand</summary>

**param**: `number` Start position  
**param**: `number` Number of characters to delete  
Delete part of the string.

```js
// deleteData (main)
var {firstChild} = Parser.parse('abc');
firstChild.deleteData(1, 1);
assert.equal(firstChild, 'ac');
```

</details>

## insertData

<details>
	<summary>Expand</summary>

**param**: `number` Position to insert  
**param**: `string` String to insert  
Insert a string.

```js
// insertData (main)
var {firstChild} = Parser.parse('ab');
firstChild.insertData(1, 'c');
assert.equal(firstChild, 'acb');
```

</details>

## substringData

<details>
	<summary>Expand</summary>

**param**: `number` Start position  
**param**: `number` Number of characters to extract  
**returns**: `string`  
Extract a substring.

```js
// substringData (main)
var {firstChild} = Parser.parse('abc');
assert.strictEqual(firstChild.substringData(1, 1), 'b');
```

</details>

## splitText

<details>
	<summary>Expand</summary>

**param**: `number` Position to split  
Split the text node into two parts.

```js
// splitText (main)
var {firstChild} = Parser.parse('ab');
firstChild.splitText(1);
assert.equal(firstChild, 'a');
assert.equal(firstChild.nextSibling, 'b');
```

</details>

## escape

<details>
	<summary>Expand</summary>

*version added: 1.1.4*

Escape the `=` sign in the text node.

```js
// escape (main)
var root = Parser.parse('a=b=');
root.firstChild.escape();
assert.deepStrictEqual(
	root.childNodes.map(String),
	['a', '{{=}}', 'b', '{{=}}'],
);
```

</details>
