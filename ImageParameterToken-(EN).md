<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [name ✅](#name)
	- [link ✅](#link)
	- [thumb ✅](#thumb)
	- [value](#value)
	- [size](#size)
	- [width](#width)
	- [height](#height)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [getValue ✅](#getvalue)
	- [cloneNode](#clonenode)
	- [setValue](#setvalue)
	- [getUrl](#geturl)

</details>

# Other Languages

- [简体中文](./ImageParameterToken)

# Introduction

Image parameter. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## name

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Parameter name.

```js
// name
var param = Parser.parse("[[file:a|b]]").querySelector("image-parameter");
assert.equal(param, "b");
assert.strictEqual(param.name, "caption");
```

</details>

## link

<details>
	<summary>✅ Expand</summary>

**type**: `string | Title`  
Image link. Read-only in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.

```js
// link
var param = Parser.parse("[[file:a|link=//b]]")
	.querySelector("image-parameter");
assert.equal(param, "link=//b");
assert.strictEqual(param.link, "//b");
```

```js
// link (main)
var param = Parser.parse("[[file:a|link=//b]]")
	.querySelector("image-parameter");
param.link = "c";
assert.equal(param, "link=c");
```

</details>

## thumb

<details>
	<summary>✅ Expand</summary>

*version added: 1.29.0*

**type**: `Title`  
Thumbnail file title. Read-only in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.

```js
// thumb
var param = Parser.parse("[[file:a|thumb=b]]")
	.querySelector("image-parameter");
assert.equal(param, "thumb=b");
assert.deepStrictEqual(param.thumb, param.normalizeTitle("b", 6, {page: ""}));
```

```js
// thumb (main)
var param = Parser.parse("[[file:a|thumb=b]]")
	.querySelector("image-parameter");
param.thumb = "c";
assert.equal(param, "thumb=c");
```

</details>

## value

<details>
	<summary>Expand</summary>

**type**: `string | true`  
See [`getValue`](#getvalue) and [`setValue`](#setvalue) methods.

```js
// value (main)
var param = Parser.parse("[[file:a|thumb]]").querySelector("image-parameter");
assert.equal(param, "thumb");
assert.strictEqual(param.value, true);
param.value = false;
assert.strictEqual(param.parentNode, undefined);
```

</details>

## size

<details>
	<summary>Expand</summary>

**type**: `{width: string, height: string}`  
Image size.

```js
// size (main)
var param = Parser.parse("[[file:a|1px]]").querySelector("image-parameter");
assert.equal(param, "1px");
assert.deepStrictEqual(param.size, {width: "1", height: ""});
param.size = {width: "", height: "2"};
assert.equal(param, "x2px");
```

</details>

## width

<details>
	<summary>Expand</summary>

**type**: `number`  
Image width.

```js
// width (main)
var param = Parser.parse("[[file:a|1x1px]]").querySelector("image-parameter");
assert.equal(param, "1x1px");
assert.strictEqual(param.width, "1");
param.width = undefined;
assert.equal(param, "x1px");
```

</details>

## height

<details>
	<summary>Expand</summary>

**type**: `number`  
Image height.

```js
// height (main)
var param = Parser.parse("[[file:a|1x1px]]").querySelector("image-parameter");
assert.equal(param, "1x1px");
assert.strictEqual(param.height, "1");
param.height = undefined;
assert.equal(param, "1px");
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
var param = Parser.parse("[[file:a|link=%25%]]")
	.querySelector("image-parameter");
assert.equal(param, "link=%25%");
assert.deepStrictEqual(param.lint(), [
	{
		rule: "url-encoding",
		severity: "warning",
		message: "unnecessary percent-encoding in an internal link",
		startLine: 0,
		startCol: 9,
		startIndex: 9,
		endLine: 0,
		endCol: 18,
		endIndex: 18,
		fix: {
			desc: "decode",
			range: [9, 18],
			text: "link=%%",
		},
	},
]);

param = Parser.parse("<gallery>a|link=http://b/| c</gallery>")
	.querySelector("image-parameter");
assert.equal(param, "link=http://b/| c");
assert.deepStrictEqual(param.lint(), [
	{
		rule: "invalid-gallery",
		severity: "error",
		message: "invalid link in gallery image",
		startLine: 0,
		startCol: 11,
		startIndex: 11,
		endLine: 0,
		endCol: 28,
		endIndex: 28,
		suggestions: [
			{
				desc: "whitespace",
				range: [25, 25],
				text: " ",
			},
		],
	},
]);
```

</details>

## getValue

<details>
	<summary>✅ Expand</summary>

**returns**: `string | true`  
Get the parameter value.

```js
// getValue
var [thumbnail, width] = Parser.parse("[[file:a|thumb|100px]]")
	.querySelectorAll("image-parameter");
assert.equal(thumbnail, "thumb");
assert.equal(width, "100px");
assert.strictEqual(thumbnail.getValue(), true);
assert.strictEqual(width.getValue(), "100");
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var param = Parser.parse("[[file:a|link=b]]").querySelector("image-parameter");
assert.equal(param, "link=b");
assert.deepStrictEqual(param.cloneNode(), param);
```

</details>

## setValue

<details>
	<summary>Expand</summary>

**param**: `string | true` parameter value  
Set the parameter value.

```js
// setValue (main)
var [thumbnail, width] = Parser.parse("[[file:a|thumb|100px]]")
	.querySelectorAll("image-parameter");
assert.equal(thumbnail, "thumb");
assert.equal(width, "100px");
thumbnail.setValue(false);
width.setValue("x100");
assert.strictEqual(thumbnail.parentNode, undefined);
assert.equal(width, "x100px");
```

</details>

## getUrl

<details>
	<summary>Expand</summary>

*version added: 1.11.0*

**returns**: `string` URL  
Get the image link.

```js
// getUrl (main)
var link = Parser.parse("[[file:a|link=//a]]")
	.querySelector("image-parameter");
assert.equal(link, "link=//a");
assert.strictEqual(link.getUrl(), "https://a/");
```

</details>
