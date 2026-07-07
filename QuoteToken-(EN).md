<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [bold ✅](#bold)
	- [italic ✅](#italic)
	- [closing](#closing)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [json 🌐](#json)
	- [cloneNode](#clonenode)
	- [findMatchingQuote](#findmatchingquote)
	- [getRange](#getrange)

</details>

# Other Languages

- [简体中文](./QuoteToken)

# Introduction

Single quotes (italic or bold). This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## bold

<details>
	<summary>✅ Expand</summary>

*version added：1.3.9*

**type**: `boolean`  
Whether it is bold.

```js
// bold
var {firstChild} = Parser.parse("'''");
assert.ok(firstChild.bold);
```

</details>

## italic

<details>
	<summary>✅ Expand</summary>

*version added：1.3.9*

**type**: `boolean`  
Whether it is italic.

```js
// italic
var {firstChild} = Parser.parse("''");
assert.ok(firstChild.italic);
```

</details>

## closing

<details>
	<summary>Expand</summary>

*version added：1.16.5*

**type**: `{bold?: boolean, italic?: boolean}`  
Whether it is a closing `<b>`/`<i>` tag.

```js
// closing (main)
var {firstChild} = Parser.parse("''");
assert.deepStrictEqual(firstChild.closing, {italic: false});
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
var {firstChild: {firstChild: {lastChild}}} = Parser.parse("==''''==");
assert.equal(lastChild, "'''");
assert.deepStrictEqual(lastChild.lint(), [
	{
		rule: "lonely-apos",
		severity: "warning",
		message: `lonely "'"`,
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 3,
		endIndex: 3,
		suggestions: [
			{
				desc: "escape",
				range: [2, 3],
				text: "&apos;",
			},
			{
				desc: "remove",
				range: [2, 3],
				text: "",
			},
		],
	},
	{
		rule: "bold-header",
		severity: "warning",
		message: "bold text in a section header",
		startLine: 0,
		startCol: 3,
		startIndex: 3,
		endLine: 0,
		endCol: 6,
		endIndex: 6,
		suggestions: [
			{
				desc: "remove",
				range: [3, 6],
				text: "",
			},
		],
	},
]);
```

</details>

## json

<details>
	<summary>🌐 Expand</summary>

Save the syntax tree as JSON.

```js
// json (print)
var {lastChild} = Parser.parse(" ''");
assert.deepStrictEqual(lastChild.json(), {
	range: [1, 3],
	type: "quote",
	bold: false,
	italic: true,
	childNodes: [
		{
			range: [1, 3],
			data: "''",
		},
	],
});
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {firstChild} = Parser.parse("''");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## findMatchingQuote

<details>
	<summary>Expand</summary>

*version added: 1.30.0*

**param** `'bold' | 'italic'` type of apostrophes to find  
**returns**: `this | undefined`  
Find the matching apostrophes for the given type.

```js
// findMatchingQuote (self)
var {firstChild, lastChild} = Parser.parse("'''''a'''");
assert.equal(firstChild, "'''''");
assert.equal(lastChild, "'''");
assert.strictEqual(firstChild.findMatchingQuote("bold"), lastChild);
assert.strictEqual(firstChild.findMatchingQuote("italic"), undefined);
assert.strictEqual(lastChild.findMatchingQuote(), firstChild);
```

</details>

## getRange

<details>
	<summary>Expand</summary>

*version added: 1.30.0*

**param** `'bold' | 'italic'` type of apostrophes to find  
**returns**: [`AstRange | undefined`](./AstRange-%28EN%29)  
Try to get the range of bold/italic text.

```js
// getRange (self)
var {firstChild, lastChild} = Parser.parse("'''''a'''");
assert.equal(firstChild, "'''''");
assert.equal(lastChild, "'''");
assert.equal(firstChild.getRange("bold"), "a");
assert.strictEqual(firstChild.getRange("italic"), undefined);
assert.equal(lastChild.getRange(), "a");
```

</details>
