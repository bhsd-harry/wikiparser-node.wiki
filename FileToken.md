<details>
	<summary>目录</summary>

- [简介](#简介)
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

- [English](./FileToken-%28EN%29)

# 简介

文件。这个类继承了 [LinkBaseToken](./LinkBaseToken) 类的全部属性和方法。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## extension

<details>
	<summary>✅ 展开</summary>

*加入的版本：1.5.3*

**type**: `string`  
文件扩展名，只读。

```js
// extension (print)
var {firstChild} = Parser.parse("[[file:a.jpg]]");
assert.strictEqual(firstChild.extension, "jpg");
```

</details>

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
文件页面名，只读。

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
	<summary>展开</summary>

**type**: `string | Title`  
图片链接。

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
	<summary>展开</summary>

**type**: `{width: string, height: string}`  
图片大小。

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
	<summary>展开</summary>

**type**: `number`  
图片宽度。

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
	<summary>展开</summary>

**type**: `number`  
图片高度。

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
	<summary>展开</summary>

*加入的版本：1.47.0*

**type**: `Set<string>`  
以 Set 表示的 `class` 属性，只读。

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
	<summary>展开</summary>

*加入的版本：1.47.0*

**type**: `string`  
以字符串表示的 `class` 属性。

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
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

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
	<summary>✅ 展开</summary>

**returns**: [`ImageParameterToken[]`](./ImageParameterToken)  
获取所有图片参数节点。

```js
// getAllArgs
var {firstChild} = Parser.parse("[[file:a|thumb|1px|link=b|alt=c|d]]");
assert.deepStrictEqual(firstChild.getAllArgs(), firstChild.childNodes.slice(1));
```

</details>

## getArgs

<details>
	<summary>✅ 展开</summary>

**param**: `string` 参数名  
**returns**: [`ImageParameterToken[]`](./ImageParameterToken)  
获取指定图片参数。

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
	<summary>✅ 展开</summary>

**param**: `string` 参数名  
**returns**: [`ImageParameterToken`](./ImageParameterToken)  
获取生效的指定图片参数。

```js
// getArg
var {firstChild} = Parser.parse("[[file:a|link=b|链接=c]]");
assert.strictEqual(firstChild.getArg("link"), firstChild.lastChild);
```

</details>

## getValue

<details>
	<summary>✅ 展开</summary>

**param**: `string` 参数名  
**returns**: `string | true`  
获取生效的指定图片参数值。

```js
// getValue
var {firstChild} = Parser.parse("[[file:a|b|c]]");
assert.strictEqual(firstChild.getValue("caption"), "c");
```

</details>

## json

<details>
	<summary>🌐 展开</summary>

将语法树保存为 JSON。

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
	<summary>展开</summary>

**returns**: [`ImageParameterToken[]`](./ImageParameterToken)  
获取图片框架属性参数节点。

```js
// getFrameArgs (main)
var {firstChild} = Parser.parse("[[file:a|thumb]]");
assert.deepStrictEqual(firstChild.getFrameArgs(), [firstChild.lastChild]);
```

</details>

## getHorizAlignArgs

<details>
	<summary>展开</summary>

**returns**: [`ImageParameterToken[]`](./ImageParameterToken)  
获取图片水平对齐参数节点。

```js
// getHorizAlignArgs (main)
var {firstChild} = Parser.parse("[[file:a|none]]");
assert.deepStrictEqual(firstChild.getHorizAlignArgs(), [firstChild.lastChild]);
```

</details>

## getVertAlignArgs

<details>
	<summary>展开</summary>

**returns**: [`ImageParameterToken[]`](./ImageParameterToken)  
获取图片垂直对齐参数节点。

```js
// getVertAlignArgs (main)
var {firstChild} = Parser.parse("[[file:a|top]]");
assert.deepStrictEqual(firstChild.getVertAlignArgs(), [firstChild.lastChild]);
```

</details>

## setTarget

<details>
	<summary>展开</summary>

**param**: `string` 文件目标  
设置文件目标。

```js
// setTarget (main)
var {firstChild} = Parser.parse("[[file:a]]");
firstChild.setTarget("file:b");
assert.equal(firstChild, "[[file:b]]");
```

</details>

## hasArg

<details>
	<summary>展开</summary>

**param**: `string` 参数名  
**returns**: `boolean`  
是否具有指定图片参数。

```js
// hasArg (main)
var {firstChild} = Parser.parse("[[file:a|b]]");
assert.ok(firstChild.hasArg("caption"));
```

</details>

## removeArg

<details>
	<summary>展开</summary>

**param**: `string` 参数名  
移除指定图片参数。

```js
// removeArg (main)
var {firstChild} = Parser.parse("[[file:a|link=b]]");
firstChild.removeArg("link");
assert.equal(firstChild, "[[file:a]]");
```

</details>

## getKeys

<details>
	<summary>展开</summary>

**returns**(): `Set<string>`  
获取图片参数名。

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
	<summary>展开</summary>

**param**: `string` 参数名  
**returns**: `(string | true)[]`  
获取指定的图片参数值。

```js
// getValues (main)
var {firstChild} = Parser.parse("[[file:a|b|c]]");
assert.deepStrictEqual(firstChild.getValues("caption"), ["b", "c"]);
```

</details>

## setValue

<details>
	<summary>展开</summary>

**param**: `string` 参数名  
**param**: `string | boolean` 参数值  
设置图片参数。

```js
// setValue (main)
var {firstChild} = Parser.parse("[[file:a|thumb]]");
firstChild.setValue("thumbnail", false);
firstChild.setValue("width", "100");
firstChild.setValue("framed", true);
assert.equal(firstChild, "[[file:a|100px|framed]]");
```

</details>
