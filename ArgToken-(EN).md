<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [default 🌐](#default)
	- [name ✅](#name)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [json 🌐](#json)
	- [cloneNode](#clonenode)
	- [removeRedundant](#removeredundant)
	- [setName](#setname)
	- [setDefault](#setdefault)

</details>

# Other Languages

- [简体中文](./ArgToken)

# Introduction

Template arguments wrapped in `{{{}}}`. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## default

<details>
	<summary>🌐 Expand</summary>

**type**: `string | false`  
Default value. Read-only in the [Browser](./Home-%28EN%29#browser-compatible) version.

```js
// default (print)
var {firstChild} = Parser.parse("{{{a}}}");
assert.equal(firstChild, "{{{a}}}");
assert.strictEqual(firstChild.default, false);
```

```js
// default (main)
var {firstChild} = Parser.parse("{{{a}}}");
firstChild.default = "b";
assert.equal(firstChild, "{{{a|b}}}");
```

</details>

## name

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Name of the argument, read-only.

```js
// name
var {firstChild} = Parser.parse("{{{a}}}");
assert.equal(firstChild, "{{{a}}}");
assert.strictEqual(firstChild.name, "a");
```

```js
// name (main)
var {firstChild} = Parser.parse("{{{a}}}"),
	argName = firstChild.firstChild;
argName.replaceChildren("b");
assert.strictEqual(firstChild.name, "b");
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
var noinclude = Parser.parse("<ref>{{{a|b}}}</ref>").querySelector("arg"),
	include = Parser.parse("{{{a|b|c}}}", true).firstChild;
assert.equal(noinclude, "{{{a|b}}}");
assert.deepStrictEqual(noinclude.lint(), [
	{
		rule: "no-arg",
		severity: "warning",
		message: "unexpected template argument",
		startLine: 0,
		startCol: 5,
		startIndex: 5,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
		suggestions: [
			{
				desc: "expand",
				range: [5, 14],
				text: "b",
			},
		],
	},
	{
		rule: "arg-in-ext",
		severity: "warning",
		message: "template argument inside an extension tag",
		startLine: 0,
		startCol: 5,
		startIndex: 5,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
	},
]);
assert.equal(include, "{{{a|b|c}}}");
assert.deepStrictEqual(include.lint(), [
	{
		rule: "no-ignored",
		severity: "error",
		message: "invisible content inside triple braces",
		startLine: 0,
		startCol: 6,
		startIndex: 6,
		endLine: 0,
		endCol: 8,
		endIndex: 8,
		suggestions: [
			{
				desc: "remove",
				range: [6, 8],
				text: "",
			},
			{
				desc: "escape",
				range: [6, 7],
				text: "{{!}}",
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
var {lastChild} = Parser.parse(" {{{a}}}");
assert.deepStrictEqual(lastChild.json(), {
	range: [1, 8],
	type: "arg",
	name: "a",
	default: false,
	childNodes: [
		{
			range: [4, 5],
			type: "arg-name",
			childNodes: [
				{
					range: [4, 5],
					data: "a",
				},
			],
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
var {firstChild} = Parser.parse("{{{a}}}");
assert.equal(firstChild, "{{{a}}}");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## removeRedundant

<details>
	<summary>Expand</summary>

Remove redundant parts.

```js
// removeRedundant (main)
var {firstChild} = Parser.parse("{{{a|b|c}}}");
assert.equal(firstChild, "{{{a|b|c}}}");
firstChild.removeRedundant();
assert.equal(firstChild, "{{{a|b}}}");
```

</details>

## setName

<details>
	<summary>Expand</summary>

**param**: `string` new argument name  
Set the argument name.

```js
// setName (main)
var {firstChild} = Parser.parse("{{{a}}}");
assert.equal(firstChild, "{{{a}}}");
firstChild.setName("b");
assert.equal(firstChild, "{{{b}}}");
```

</details>

## setDefault

<details>
	<summary>Expand</summary>

**param**: `string` new default value  
Set the default value.

```js
// setDefault (main)
var {firstChild} = Parser.parse("{{{a}}}");
assert.equal(firstChild, "{{{a}}}");
firstChild.setDefault("b");
assert.equal(firstChild, "{{{a|b}}}");
```

</details>
