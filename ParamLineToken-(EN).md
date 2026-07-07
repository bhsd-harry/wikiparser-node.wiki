- [Introduction](#introduction)
- [Properties](#properties)
	- [key](#key)
	- [name ✅](#name)
	- [type ✅](#type)
	- [value](#value)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [getKey](#getkey)
	- [getValue](#getvalue)
	- [lint ✅](#lint)
	- [print 🌐](#print)
	- [setKey](#setkey)
	- [setValue](#setvalue)

# Other Languages

- [简体中文](./ParamLineToken)

# Introduction

One-line parameter inside `<dynamicpagelist>` or `<inputbox>`. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## key

<details>
	<summary>Expand</summary>

*version added: 1.45.0*

**type**: `string | undefined`  
Reasonable name of the parameter. If failed to get a reasonable name, return `undefined`.

```js
// key (main)
var line = Parser.parse("<inputbox> Type = create </inputbox>")
	.querySelector("param-line");
assert.equal(line, " Type = create ");
assert.strictEqual(line.key, "type");
line.key = "placeholder";
assert.equal(line, "placeholder= create ");
```

</details>

## name

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Name of the extension tag in lowercase, read-only.

```js
// name
var line = Parser.parse("<inputbox>type=create</inputbox>")
	.querySelector("param-line");
assert.equal(line, "type=create");
assert.strictEqual(line.name, "inputbox");
```

</details>

## type

<details>
	<summary>✅ Expand</summary>

**type**: `'param-line'`  

```js
// type
var line = Parser.parse("<inputbox>type=create</inputbox>")
	.querySelector("param-line");
assert.equal(line, "type=create");
assert.strictEqual(line.type, "param-line");
```

</details>

## value

<details>
	<summary>Expand</summary>

*version added: 1.45.0*

**type**: `string | undefined`  
Parameter value.

```js
// value (main)
var line = Parser.parse("<inputbox> Type = create </inputbox>")
	.querySelector("param-line");
assert.equal(line, " Type = create ");
assert.strictEqual(line.value, "create");
line.value = "search";
assert.equal(line, " Type =search");
```

</details>

# Methods

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var line = Parser.parse("<inputbox>type=create</inputbox>")
	.querySelector("param-line");
assert.equal(line, "type=create");
assert.deepStrictEqual(line.cloneNode(), line);
```

</details>

## getKey

<details>
	<summary>Expand</summary>

*version added: 1.45.0*

**returns**: `string | undefined`  
Get a reasonable name of the parameter. If failed to get a reasonable name, return `undefined`.

```js
// getKey (main)
var line = Parser.parse("<inputbox> Type = create </inputbox>")
	.querySelector("param-line");
assert.equal(line, " Type = create ");
assert.strictEqual(line.getKey(), "type");
```

</details>

## getValue

<details>
	<summary>Expand</summary>

*version added: 1.45.0*

**returns**: `string | undefined`  
Get the parameter value.

```js
// getValue (main)
var line = Parser.parse("<inputbox> Type = create </inputbox>")
	.querySelector("param-line");
assert.equal(line, " Type = create ");
assert.strictEqual(line.getValue(), "create");
```

</details>

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var [, line] = Parser.parse(`<inputbox>
<nowiki>type</nowiki>=create
</inputbox>`).querySelectorAll("param-line");
assert.equal(line, "<nowiki>type</nowiki>=create");
assert.deepStrictEqual(line.lint(), [
	{
		rule: "no-ignored",
		severity: "error",
		message: "invalid parameter of <inputbox>",
		startLine: 1,
		startCol: 0,
		startIndex: 11,
		endLine: 1,
		endCol: 28,
		endIndex: 39,
		suggestions: [
			{
				desc: "remove",
				range: [10, 39],
				text: "",
			},
		],
	},
]);

line = Parser.parse("<dynamicpagelist>category</dynamicpagelist>")
	.querySelector("param-line");
assert.equal(line, "category");
assert.deepStrictEqual(line.lint(), [
	{
		rule: "no-ignored",
		severity: "error",
		message: "invalid parameter of <dynamicpagelist>",
		startLine: 0,
		startCol: 17,
		startIndex: 17,
		endLine: 0,
		endCol: 25,
		endIndex: 25,
		suggestions: [
			{
				desc: "remove",
				range: [17, 25],
				text: "",
			},
		],
	},
]);

line = Parser.parse("<inputbox># {{template}}</inputbox>")
	.querySelector("param-line");
assert.equal(line, "# {{template}}");
assert.deepStrictEqual(line.lint(), [
	{
		rule: "no-ignored",
		severity: "error",
		message: "invalid parameter of <inputbox>",
		startLine: 0,
		startCol: 10,
		startIndex: 10,
		endLine: 0,
		endCol: 24,
		endIndex: 24,
		suggestions: [
			{
				desc: "remove",
				range: [10, 24],
				text: "",
			},
		],
	},
]);

[, line] = Parser.parse("<seo>|Title=A</seo>")
	.querySelectorAll("param-line");
assert.equal(line, "Title=A");
assert.deepStrictEqual(line.lint(), [
	{
		rule: "no-ignored",
		severity: "error",
		message: "invalid parameter of <seo>",
		startLine: 0,
		startCol: 6,
		startIndex: 6,
		endLine: 0,
		endCol: 13,
		endIndex: 13,
		suggestions: [
			{
				desc: "remove",
				range: [5, 13],
				text: "",
			},
		],
	},
]);

line = Parser.parse("<inputbox>{{{1}}}</inputbox>", true)
	.querySelector("param-line");
assert.equal(line, "{{{1}}}");
assert.deepStrictEqual(line.lint(), [
	{
		rule: "arg-in-ext",
		severity: "warning",
		message: "template argument inside an extension tag",
		startLine: 0,
		startCol: 10,
		startIndex: 10,
		endLine: 0,
		endCol: 17,
		endIndex: 17,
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
// print (print)
var line = Parser.parse("<inputbox>type=create</inputbox>")
	.querySelector("param-line");
assert.equal(line, "type=create");
assert.strictEqual(
	line.print(),
	`<span class="wpb-param-line"><span class="wpb-param-line-key">type</span>=<span class="wpb-param-line-value">create</span></span>`,
);
```

</details>

## setKey

<details>
	<summary>Expand</summary>

*version added: 1.45.0*

**param**: `string` Parameter name  
Set the parameter name.

```js
// setKey (main)
var [first, last] = Parser.parse(`<inputbox> Type = create 
 Foo </inputbox>`).querySelectorAll("param-line");
assert.equal(first, " Type = create ");
assert.equal(last, " Foo ");
first.setKey("placeholder");
assert.equal(first, "placeholder= create ");
last.setKey("preload");
assert.equal(last, "preload= Foo ");
```

</details>

## setValue

<details>
	<summary>Expand</summary>

*version added: 1.45.0*

**param**: `string` Parameter value  
Set the parameter value.

```js
// setValue (main)
var [first, last] = Parser.parse(`<inputbox> Type = create 
 placeholder </inputbox>`).querySelectorAll("param-line");
assert.equal(first, " Type = create ");
assert.equal(last, " placeholder ");
first.setValue("search");
assert.equal(first, " Type =search");
last.setValue("Foo");
assert.equal(last, " placeholder =Foo");
```

</details>
