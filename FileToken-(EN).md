<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [extension ✅](#extension)
	- [name ✅](#name)
	- [link](#link)
	- [size](#size)
	- [width](#width)
	- [height](#height)
	- [classList](#classlist)
	- [className](#classname)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [getAllArgs ✅](#getallargs)
	- [getArgs ✅](#getargs)
	- [getArg ✅](#getarg)
	- [getValue ✅](#getvalue)
	- [json 🌐](#json)
	- [getFrameArgs](#getframeargs)
	- [getHorizAlignArgs](#gethorizalignargs)
	- [getVertAlignArgs](#getvertalignargs)
	- [setTarget](#settarget)
	- [hasArg](#hasarg)
	- [removeArg](#removearg)
	- [getKeys](#getkeys)
	- [getValues](#getvalues)
	- [setValue](#setvalue)

</details>

# Other Languages

- [简体中文](./FileToken)

# Introduction

File. This class inherits all the properties and methods of the [LinkBaseToken](./LinkBaseToken-%28EN%29) class.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## extension

<details>
	<summary>✅ Expand</summary>

*version added: 1.5.3*

**type**: `string`  
File extension, read-only.

```js
// extension (print)
var {firstChild} = Parser.parse("[[file:a.jpg]]");
assert.strictEqual(firstChild.extension, "jpg");
```

</details>

## name

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
File name，read-only.

```js
// name
var {firstChild} = Parser.parse("[[file:a]]");
assert.strictEqual(firstChild.name, "File:A");
```

```js
// name (main)
var {firstChild} = Parser.parse("[[file:a]]");
firstChild.firstChild.setText("file:b", 0);
assert.strictEqual(firstChild.name, "File:B");
```

</details>

## link

<details>
	<summary>Expand</summary>

**type**: `string | Title`  
File link.

```js
// link (main)
var {firstChild, lastChild} = Parser.parse("[[file:a]][[file:b|link=c]]");
assert.equal(firstChild, "[[file:a]]");
assert.equal(lastChild, "[[file:b|link=c]]");
assert.deepStrictEqual(firstChild.link, firstChild.normalizeTitle("file:a"));
assert.deepStrictEqual(
	lastChild.link,
	lastChild.normalizeTitle("c", 0, {page: ""}),
);
firstChild.link = "//c";
assert.equal(firstChild, "[[file:a|link=//c]]");
```

</details>

## size

<details>
	<summary>Expand</summary>

**type**: `{width: string, height: string}`  
Image size.

```js
// size (main)
var {firstChild} = Parser.parse("[[file:a|x1px]]");
assert.deepStrictEqual(firstChild.size, {width: "", height: "1"});
firstChild.size = {width: "1", height: "1"};
assert.equal(firstChild, "[[file:a|1x1px]]");
```

</details>

## width

<details>
	<summary>Expand</summary>

**type**: `number`  
Image width.

```js
// width (main)
var {firstChild} = Parser.parse("[[file:a|1x1px]]");
assert.strictEqual(firstChild.width, "1");
firstChild.width = undefined;
assert.equal(firstChild, "[[file:a|x1px]]");
```

</details>

## height

<details>
	<summary>Expand</summary>

**type**: `number`  
Image height.

```js
// height (main)
var {firstChild} = Parser.parse("[[file:a|1x1px]]");
assert.strictEqual(firstChild.height, "1");
firstChild.height = undefined;
assert.equal(firstChild, "[[file:a|1px]]");
```

</details>

## classList

<details>
	<summary>Expand</summary>

*version added: 1.47.0*

**type**: `Set<string>`  
The `class` attribute as a Set, read-only.

```js
// classList (main)
var {firstChild} = Parser.parse("[[file:a|class=a  b]]");
assert.ok(firstChild.classList instanceof Set);
assert.deepStrictEqual(new Set(firstChild.classList), new Set(["a", "b"]));
firstChild.classList.add("c");
assert.equal(firstChild, "[[file:a|class=a b c]]");
firstChild.classList.delete("a");
assert.equal(firstChild, "[[file:a|class=b c]]");
firstChild.classList.clear();
assert.equal(firstChild, "[[file:a]]");
```

</details>

## className

<details>
	<summary>Expand</summary>

*version added: 1.47.0*

**type**: `string`  
The `class` attribute as a string.

```js
// className (main)
var {firstChild} = Parser.parse("[[file:a|class= a ]]");
assert.strictEqual(firstChild.className, "a");
firstChild.className = "a  b";
assert.equal(firstChild, "[[file:a|class=a  b]]");
assert.strictEqual(firstChild.className, "a  b");
firstChild.className = "";
assert.equal(firstChild, "[[file:a]]");
assert.strictEqual(firstChild.className, "");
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
var {firstChild} = Parser
	.parse("[[file:a|frameless|framed|left|none|sub|top|b|c|alt=]]");
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: "invalid-gallery",
		severity: "error",
		message: "missing file extension",
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 54,
		endIndex: 54,
	},
	{
		rule: "blank-alt",
		severity: "warning",
		message: "blank alt attribute",
		startLine: 0,
		startCol: 48,
		startIndex: 48,
		endLine: 0,
		endCol: 52,
		endIndex: 52,
		fix: {
			desc: "remove",
			range: [47, 52],
			text: "",
		},
	},
	{
		rule: "no-duplicate",
		severity: "error",
		message: "duplicate image caption parameter",
		startLine: 0,
		startCol: 44,
		startIndex: 44,
		endLine: 0,
		endCol: 45,
		endIndex: 45,
		suggestions: [
			{
				desc: "remove",
				range: [43, 45],
				text: "",
			},
		],
	},
	{
		rule: "no-duplicate",
		severity: "error",
		message: "duplicate image caption parameter",
		startLine: 0,
		startCol: 46,
		startIndex: 46,
		endLine: 0,
		endCol: 47,
		endIndex: 47,
		suggestions: [
			{
				desc: "remove",
				range: [45, 47],
				text: "",
			},
		],
	},
	{
		rule: "no-duplicate",
		severity: "error",
		message: "conflicting image frame parameter",
		startLine: 0,
		startCol: 9,
		startIndex: 9,
		endLine: 0,
		endCol: 18,
		endIndex: 18,
		suggestions: [
			{
				desc: "remove",
				range: [8, 18],
				text: "",
			},
		],
	},
	{
		rule: "no-duplicate",
		severity: "error",
		message: "conflicting image frame parameter",
		startLine: 0,
		startCol: 19,
		startIndex: 19,
		endLine: 0,
		endCol: 25,
		endIndex: 25,
		suggestions: [
			{
				desc: "remove",
				range: [18, 25],
				text: "",
			},
		],
	},
	{
		rule: "no-duplicate",
		severity: "error",
		message: "conflicting image horizontal-alignment parameter",
		startLine: 0,
		startCol: 26,
		startIndex: 26,
		endLine: 0,
		endCol: 30,
		endIndex: 30,
		suggestions: [
			{
				desc: "remove",
				range: [25, 30],
				text: "",
			},
		],
	},
	{
		rule: "no-duplicate",
		severity: "error",
		message: "conflicting image horizontal-alignment parameter",
		startLine: 0,
		startCol: 31,
		startIndex: 31,
		endLine: 0,
		endCol: 35,
		endIndex: 35,
		suggestions: [
			{
				desc: "remove",
				range: [30, 35],
				text: "",
			},
		],
	},
	{
		rule: "no-duplicate",
		severity: "error",
		message: "conflicting image vertical-alignment parameter",
		startLine: 0,
		startCol: 36,
		startIndex: 36,
		endLine: 0,
		endCol: 39,
		endIndex: 39,
		suggestions: [
			{
				desc: "remove",
				range: [35, 39],
				text: "",
			},
		],
	},
	{
		rule: "no-duplicate",
		severity: "error",
		message: "conflicting image vertical-alignment parameter",
		startLine: 0,
		startCol: 40,
		startIndex: 40,
		endLine: 0,
		endCol: 43,
		endIndex: 43,
		suggestions: [
			{
				desc: "remove",
				range: [39, 43],
				text: "",
			},
		],
	},
]);
```

</details>

## getAllArgs

<details>
	<summary>✅ Expand</summary>

**returns**: [`ImageParameterToken[]`](./ImageParameterToken-%28EN%29)  
Get all image parameter nodes.

```js
// getAllArgs
var {firstChild} = Parser.parse("[[file:a|thumb|1px|link=b|alt=c|d]]");
assert.deepStrictEqual(firstChild.getAllArgs(), firstChild.childNodes.slice(1));
```

</details>

## getArgs

<details>
	<summary>✅ Expand</summary>

**param**: `string` parameter name  
**returns**: [`ImageParameterToken[]`](./ImageParameterToken-%28EN%29)  
Get specified image parameter nodes.

```js
// getArgs
var {firstChild} = Parser.parse("[[file:a|link=b|链接=c]]");
assert.deepStrictEqual(
	firstChild.getArgs("link"),
	firstChild.childNodes.slice(1),
);
```

</details>

## getArg

<details>
	<summary>✅ Expand</summary>

**param**: `string` parameter name  
**returns**: [`ImageParameterToken`](./ImageParameterToken-%28EN%29)  
Get effective node of the specified image parameter.

```js
// getArg
var {firstChild} = Parser.parse("[[file:a|link=b|链接=c]]");
assert.strictEqual(firstChild.getArg("link"), firstChild.lastChild);
```

</details>

## getValue

<details>
	<summary>✅ Expand</summary>

**param**: `string` parameter name  
**returns**: `string | true`  
Get effective value of the specified image parameter.

```js
// getValue
var {firstChild} = Parser.parse("[[file:a|b|c]]");
assert.strictEqual(firstChild.getValue("caption"), "c");
```

</details>

## json

<details>
	<summary>🌐 Expand</summary>

Save the syntax tree as JSON.

```js
// json (print)
var {lastChild} = Parser.parse(" [[file:a.jpg|1px]]");
assert.deepStrictEqual(lastChild.json(), {
	range: [1, 19],
	type: "file",
	name: "File:A.jpg",
	extension: "jpg",
	childNodes: [
		{
			range: [3, 13],
			type: "link-target",
			childNodes: [
				{
					range: [3, 13],
					data: "file:a.jpg",
				},
			],
		},
		{
			range: [14, 17],
			type: "image-parameter",
			name: "width",
			childNodes: [
				{
					range: [14, 15],
					data: "1",
				},
			],
		},
	],
});
```

</details>

## getFrameArgs

<details>
	<summary>Expand</summary>

**returns**: [`ImageParameterToken[]`](./ImageParameterToken-%28EN%29)  
Get image frame parameter nodes.

```js
// getFrameArgs (main)
var {firstChild} = Parser.parse("[[file:a|thumb]]");
assert.deepStrictEqual(firstChild.getFrameArgs(), [firstChild.lastChild]);
```

</details>

## getHorizAlignArgs

<details>
	<summary>Expand</summary>

**returns**: [`ImageParameterToken[]`](./ImageParameterToken-%28EN%29)  
Get image horizontal alignment parameter nodes.

```js
// getHorizAlignArgs (main)
var {firstChild} = Parser.parse("[[file:a|none]]");
assert.deepStrictEqual(firstChild.getHorizAlignArgs(), [firstChild.lastChild]);
```

</details>

## getVertAlignArgs

<details>
	<summary>Expand</summary>

**returns**: [`ImageParameterToken[]`](./ImageParameterToken-%28EN%29)  
Get image vertical alignment parameter nodes.

```js
// getVertAlignArgs (main)
var {firstChild} = Parser.parse("[[file:a|top]]");
assert.deepStrictEqual(firstChild.getVertAlignArgs(), [firstChild.lastChild]);
```

</details>

## setTarget

<details>
	<summary>Expand</summary>

**param**: `string` target file name  
Set target file.

```js
// setTarget (main)
var {firstChild} = Parser.parse("[[file:a]]");
firstChild.setTarget("file:b");
assert.equal(firstChild, "[[file:b]]");
```

</details>

## hasArg

<details>
	<summary>Expand</summary>

**param**: `string` parameter name  
**returns**: `boolean`  
Whether the image has the specified parameter.

```js
// hasArg (main)
var {firstChild} = Parser.parse("[[file:a|b]]");
assert.ok(firstChild.hasArg("caption"));
```

</details>

## removeArg

<details>
	<summary>Expand</summary>

**param**: `string` parameter name  
Remove the specified image parameter.

```js
// removeArg (main)
var {firstChild} = Parser.parse("[[file:a|link=b]]");
firstChild.removeArg("link");
assert.equal(firstChild, "[[file:a]]");
```

</details>

## getKeys

<details>
	<summary>Expand</summary>

**returns**(): `Set<string>`  
Get image parameter names.

```js
// getKeys (main)
var {firstChild} = Parser.parse("[[file:a|thumb|1px|link=b|alt=c|d]]");
assert.deepStrictEqual(
	firstChild.getKeys(),
	new Set(["thumbnail", "width", "link", "alt", "caption"]),
);
```

</details>

## getValues

<details>
	<summary>Expand</summary>

**param**: `string` parameter name  
**returns**: `(string | true)[]`  
Get specified image parameter values.

```js
// getValues (main)
var {firstChild} = Parser.parse("[[file:a|b|c]]");
assert.deepStrictEqual(firstChild.getValues("caption"), ["b", "c"]);
```

</details>

## setValue

<details>
	<summary>Expand</summary>

**param**: `string` parameter name  
**param**: `string | boolean` parameter value  
Set the specified image parameter.

```js
// setValue (main)
var {firstChild} = Parser.parse("[[file:a|thumb]]");
firstChild.setValue("thumbnail", false);
firstChild.setValue("width", "100");
firstChild.setValue("framed", true);
assert.equal(firstChild, "[[file:a|100px|framed]]");
```

</details>
