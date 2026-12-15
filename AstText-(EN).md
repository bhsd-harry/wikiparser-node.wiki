<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [Inherited properties from AstNode](#inherited-properties-from-astnode)
	- [data ✅](#data)
	- [length](#length)
	- [type ✅](#type)
- [Methods](#methods)
	- [Inherited methods from AstNode](#inherited-methods-from-astnode)
	- [appendData](#appenddata)
	- [cloneNode](#clonenode)
	- [deleteData](#deletedata)
	- [escape](#escape)
	- [insertData](#insertdata)
	- [lint ✅](#lint)
	- [print 🌐](#print)
	- [replaceData](#replacedata)
	- [splitText](#splittext)
	- [substringData](#substringdata)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [简体中文](./AstText)

# Introduction

Text nodes modeled after the [Text](https://developer.mozilla.org/en-US/docs/Web/API/Text) class, with properties and methods very similar to the Text class. This class inherits all the properties and methods of the [AstNode](./AstNode-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## Inherited properties from [AstNode](./AstNode-%28EN%29)

- [bold](./AstNode-%28EN%29#bold)
- [eof](./AstNode-%28EN%29#eof)
- [isConnected](./AstNode-%28EN%29#isconnected)
- [italic](./AstNode-%28EN%29#italic)
- [nextElementSibling](./AstNode-%28EN%29#nextelementsibling)
- [nextSibling ✅](./AstNode-%28EN%29#nextsibling)
- [offsetHeight ✅](./AstNode-%28EN%29#offsetheight)
- [offsetLeft](./AstNode-%28EN%29#offsetleft)
- [offsetTop](./AstNode-%28EN%29#offsettop)
- [offsetWidth ✅](./AstNode-%28EN%29#offsetwidth)
- [parentNode ✅](./AstNode-%28EN%29#parentnode)
- [previousElementSibling](./AstNode-%28EN%29#previouselementsibling)
- [previousSibling ✅](./AstNode-%28EN%29#previoussibling)
- [style](./AstNode-%28EN%29#style)

## data

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The text content of the node, read-only.

```js
// data
var {firstChild} = Parser.parse("a");
assert.strictEqual(firstChild.data, "a");
```

</details>

## length

<details>
	<summary>Expand</summary>

**type**: `number`  
The length of the text content.

```js
// length (main)
var {firstChild} = Parser.parse("ab");
assert.strictEqual(firstChild.length, 2);
firstChild.length = 1;
assert.equal(firstChild, "a");
```

</details>

## type

<details>
	<summary>✅ Expand</summary>

**type**: `'text'`  
Read-only. The text node type is always `'text'`. Conversely, `type: 'text'` must correspond to a text node.

```js
// type
var {firstChild} = Parser.parse("a");
assert.strictEqual(firstChild.type, "text");
```

</details>

# Methods

## Inherited methods from [AstNode](./AstNode-%28EN%29)

- [addEventListener](./AstNode-%28EN%29#addeventlistener)
- [after](./AstNode-%28EN%29#after)
- [before](./AstNode-%28EN%29#before)
- [compareDocumentPosition](./AstNode-%28EN%29#comparedocumentposition)
- [destroy](./AstNode-%28EN%29#destroy)
- [dispatchEvent](./AstNode-%28EN%29#dispatchevent)
- [getAbsoluteIndex ✅](./AstNode-%28EN%29#getabsoluteindex)
- [getAncestors](./AstNode-%28EN%29#getancestors)
- [getFont](./AstNode-%28EN%29#getfont)
- [getLine](./AstNode-%28EN%29#getline)
- [getLines ✅](./AstNode-%28EN%29#getlines)
- [getNextVisibleSibling](./AstNode-%28EN%29#getnextvisiblesibling)
- [getPreviousVisibleSibling](./AstNode-%28EN%29#getpreviousvisiblesibling)
- [getRelativeIndex ✅](./AstNode-%28EN%29#getrelativeindex)
- [getRootNode ✅](./AstNode-%28EN%29#getrootnode)
- [indexFromPos ✅](./AstNode-%28EN%29#indexfrompos)
- [is ✅](./AstNode-%28EN%29#is)
- [isEqualNode](./AstNode-%28EN%29#isequalnode)
- [listEventListeners](./AstNode-%28EN%29#listeventlisteners)
- [posFromIndex ✅](./AstNode-%28EN%29#posfromindex)
- [remove](./AstNode-%28EN%29#remove)
- [removeAllEventListeners](./AstNode-%28EN%29#removealleventlisteners)
- [removeEventListener](./AstNode-%28EN%29#removeeventlistener)
- [replaceWith](./AstNode-%28EN%29#replacewith)

## appendData

<details>
	<summary>Expand</summary>

**param**: `string` String to append  
Append the string to the end.

```js
// appendData (main)
var {firstChild} = Parser.parse("a");
firstChild.appendData("b");
assert.equal(firstChild, "ab");
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Clone the node.

```js
// cloneNode (main)
var {firstChild} = Parser.parse("a");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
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
var {firstChild} = Parser.parse("abcd");
firstChild.deleteData(-2, 1);
assert.equal(firstChild, "abd");
firstChild.deleteData(2);
assert.equal(firstChild, "ab");
firstChild.deleteData(-1, 2);
assert.equal(firstChild, "a");
```

</details>

## escape

<details>
	<summary>Expand</summary>

*version added: 1.1.4*

Escape the `=` sign in the text node.

```js
// escape
var root = Parser.parse("a=b=|");
root.firstChild.escape();
assert.deepStrictEqual(
	root.childNodes.map(String),
	["a", "{{=}}", "b", "{{=}}", "{{!}}"],
);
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
var {firstChild} = Parser.parse("ab");
firstChild.insertData(-1, "c");
assert.equal(firstChild, "acb");
firstChild.insertData(0, "d");
assert.equal(firstChild, "dacb");
```

</details>

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var root, lastChild, linkText, attrValue;

assert.deepStrictEqual(Parser.parse("<a>\n0<c<b </ i").firstChild.lint(), [
	{
		rule: "tag-like",
		severity: "warning",
		message: 'lonely "<"',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 2,
		endIndex: 2,
		suggestions: [
			{
				desc: "escape",
				range: [0, 1],
				text: "&lt;",
			},
		],
	},
	{
		rule: "tag-like",
		severity: "error",
		message: 'lonely "<"',
		startLine: 1,
		startCol: 3,
		startIndex: 7,
		endLine: 1,
		endCol: 5,
		endIndex: 9,
		suggestions: [
			{
				desc: "escape",
				range: [7, 8],
				text: "&lt;",
			},
		],
	},
	{
		rule: "tag-like",
		severity: "warning",
		message: 'lonely "<"',
		startLine: 1,
		startCol: 6,
		startIndex: 10,
		endLine: 1,
		endCol: 10,
		endIndex: 14,
		suggestions: [
			{
				desc: "escape",
				range: [10, 11],
				text: "&lt;",
			},
		],
	},
]);

assert.deepStrictEqual(Parser.parse("-{").firstChild.lint(), [
	{
		rule: "lonely-bracket",
		severity: "warning",
		message: 'lonely "-{"',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 2,
		endIndex: 2,
	},
]);
assert.deepStrictEqual(Parser.parse("}-").firstChild.lint(), [
	{
		rule: "lonely-bracket",
		severity: "warning",
		message: 'lonely "}-"',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 2,
		endIndex: 2,
	},
]);
assert.deepStrictEqual(Parser.parse("}{}{{}}").firstChild.lint(), [
	{
		rule: "lonely-bracket",
		severity: "warning",
		message: 'lonely "}"',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 1,
		endIndex: 1,
	},
	{
		rule: "lonely-bracket",
		severity: "warning",
		message: 'lonely "{"',
		startLine: 0,
		startCol: 3,
		startIndex: 3,
		endLine: 0,
		endCol: 5,
		endIndex: 5,
	},
	{
		rule: "lonely-bracket",
		severity: "warning",
		message: 'lonely "}"',
		startLine: 0,
		startCol: 5,
		startIndex: 5,
		endLine: 0,
		endCol: 7,
		endIndex: 7,
	},
]);
assert.deepStrictEqual(Parser.parse("{{a}}}").lastChild.lint(), [
	{
		rule: "lonely-bracket",
		severity: "warning",
		message: 'lonely "}"',
		startLine: 0,
		startCol: 5,
		startIndex: 5,
		endLine: 0,
		endCol: 6,
		endIndex: 6,
	},
]);

assert.deepStrictEqual(Parser.parse("][][[]]").firstChild.lint(), [
	{
		rule: "lonely-bracket",
		severity: "warning",
		message: 'lonely "]"',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 1,
		endIndex: 1,
	},
	{
		rule: "lonely-bracket",
		severity: "warning",
		message: 'lonely "["',
		startLine: 0,
		startCol: 3,
		startIndex: 3,
		endLine: 0,
		endCol: 5,
		endIndex: 5,
	},
	{
		rule: "lonely-bracket",
		severity: "warning",
		message: 'lonely "]"',
		startLine: 0,
		startCol: 5,
		startIndex: 5,
		endLine: 0,
		endCol: 7,
		endIndex: 7,
	},
]);

root = Parser.parse("[//a []]");
linkText = root.querySelector("ext-link-text");
({lastChild} = root);
assert.equal(linkText, "[");
assert.equal(lastChild, "]");
assert.deepStrictEqual(linkText.firstChild.lint(), [
	{
		rule: "lonely-bracket",
		severity: "warning",
		message: 'lonely "["',
		startLine: 0,
		startCol: 5,
		startIndex: 5,
		endLine: 0,
		endCol: 6,
		endIndex: 6,
		suggestions: [
			{
				desc: "escape",
				range: [6, 7],
				text: "&#93;",
			},
		],
	},
]);
assert.deepStrictEqual(lastChild.lint(), [
	{
		rule: "lonely-bracket",
		severity: "warning",
		message: 'lonely "]"',
		startLine: 0,
		startCol: 7,
		startIndex: 7,
		endLine: 0,
		endCol: 8,
		endIndex: 8,
	},
]);
assert.deepStrictEqual(Parser.parse("[ftp://a").firstChild.lint(), [
	{
		rule: "lonely-bracket",
		severity: "error",
		message: 'lonely "["',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 1,
		endIndex: 1,
	},
]);
assert.deepStrictEqual(Parser.parse("ftp://a]").lastChild.lint(), [
	{
		rule: "lonely-bracket",
		severity: "error",
		message: 'lonely "]"',
		startLine: 0,
		startCol: 7,
		startIndex: 7,
		endLine: 0,
		endCol: 8,
		endIndex: 8,
		suggestions: [
			{
				range: [0, 0],
				text: "[",
				desc: "opening bracket",
			},
		],
	},
]);

assert.deepStrictEqual(Parser.parse("中HTTP://a").firstChild.lint(), [
	{
		rule: "lonely-http",
		severity: "warning",
		message: 'lonely "http://"',
		startLine: 0,
		startCol: 1,
		startIndex: 1,
		endLine: 0,
		endCol: 8,
		endIndex: 8,
		suggestions: [
			{
				desc: "whitespace",
				range: [1, 1],
				text: " ",
			},
		],
	},
]);
assert.deepStrictEqual(
	Parser.parse("pmid: 1\nRFC：1\nisbn 123456").firstChild.lint(),
	[
		{
			rule: "lonely-http",
			severity: "warning",
			message: 'lonely "PMID"',
			startLine: 0,
			startCol: 0,
			startIndex: 0,
			endLine: 0,
			endCol: 4,
			endIndex: 4,
			suggestions: [
				{
					desc: "uppercase",
					range: [0, 4],
					text: "PMID",
				},
				{
					desc: "whitespace",
					range: [4, 5],
					text: " ",
				},
			],
		},
		{
			rule: "lonely-http",
			severity: "warning",
			message: 'lonely "RFC"',
			startLine: 1,
			startCol: 0,
			startIndex: 8,
			endLine: 1,
			endCol: 3,
			endIndex: 11,
			suggestions: [
				{
					desc: "whitespace",
					range: [11, 12],
					text: " ",
				},
			],
		},
		{
			rule: "lonely-http",
			severity: "warning",
			message: 'lonely "ISBN"',
			startLine: 2,
			startCol: 0,
			startIndex: 14,
			endLine: 2,
			endCol: 4,
			endIndex: 18,
			suggestions: [
				{
					desc: "uppercase",
					range: [14, 18],
					text: "ISBN",
				},
			],
		},
	],
);

root = Parser.parse('<p title="[[A]]http://">');
attrValue = root.querySelector("attr-value");
assert.equal(attrValue, "[[A]]http://");
assert.deepStrictEqual(attrValue.firstChild.lint(), [
	{
		rule: "lonely-bracket",
		severity: "warning",
		message: 'lonely "["',
		startLine: 0,
		startCol: 10,
		startIndex: 10,
		endLine: 0,
		endCol: 12,
		endIndex: 12,
	},
	{
		rule: "lonely-bracket",
		severity: "warning",
		message: 'lonely "]"',
		startLine: 0,
		startCol: 13,
		startIndex: 13,
		endLine: 0,
		endCol: 15,
		endIndex: 15,
	},
]);

assert.deepStrictEqual(Parser.parse("Foo\n==Bar==.\n").firstChild.lint(), [
	{
		rule: "syntax-like",
		severity: "error",
		message: "header-like syntax in plain text",
		startLine: 1,
		startCol: 0,
		startIndex: 4,
		endLine: 1,
		endCol: 8,
		endIndex: 12,
	},
]);

root = Parser.parse('<references group="[[a]]" />');
attrValue = root.querySelector("attr-value");
assert.equal(attrValue, "[[a]]");
assert.deepStrictEqual(attrValue.firstChild.lint(), []);
```

</details>

## print

<details>
	<summary>🌐 Expand</summary>

Print the text node in HTML format.

```js
// print (print)
var {firstChild} = Parser.parse("&<>");
assert.equal(firstChild.print(), "&amp;&lt;&gt;");
```

</details>

## replaceData

<details>
	<summary>✅ Expand</summary>

**param**: `string` String to replace  
Replace the string.

```js
// replaceData
var {firstChild} = Parser.parse("a");
firstChild.replaceData("b");
assert.equal(firstChild, "b");
```

</details>

## splitText

<details>
	<summary>Expand</summary>

**param**: `number` Position to split  
Split the text node into two parts.

```js
// splitText
var {firstChild} = Parser.parse("ab");
firstChild.splitText(1);
assert.equal(firstChild, "a");
assert.equal(firstChild.nextSibling, "b");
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
var {firstChild} = Parser.parse("abc");
assert.strictEqual(firstChild.substringData(-2, 1), "b");
assert.strictEqual(firstChild.substringData(1), "bc");
```

</details>

## toHtml

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**param**: `boolean` Whether to disable line breaks  
**returns**: `string`  
Convert to HTML.

```js
// toHtml (main)
var {firstChild} = Parser.parse("<\n>");
assert.strictEqual(firstChild.toHtml(), "&lt;\n&gt;");
assert.strictEqual(firstChild.toHtml(true), "&lt; &gt;");
```

</details>
