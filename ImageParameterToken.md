<details>
	<summary>目录</summary>

- [简介](#简介)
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

- [English](./ImageParameterToken-%28EN%29)

# 简介

图片参数。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
参数名。

```js
// name
var param = Parser.parse("[[file:a|b]]").querySelector("image-parameter");
assert.equal(param, "b");
assert.strictEqual(param.name, "caption");
```

</details>

## link

<details>
	<summary>✅ 展开</summary>

**type**: `string | Title`  
图片链接。在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中为只读属性。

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
	<summary>✅ 展开</summary>

*加入的版本：1.29.0*

**type**: `Title`  
缩略图文件名。在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中为只读属性。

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
	<summary>展开</summary>

**type**: `string | true`  
见 [`getValue`](#getvalue) 和 [`setValue`](#setvalue) 方法。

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
	<summary>展开</summary>

**type**: `{width: string, height: string}`  
图片大小。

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
	<summary>展开</summary>

**type**: `number`  
图片宽度。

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
	<summary>展开</summary>

**type**: `number`  
图片高度。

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
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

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
	<summary>✅ 展开</summary>

**returns**: `string | true`  
获取参数值。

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
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var param = Parser.parse("[[file:a|link=b]]").querySelector("image-parameter");
assert.equal(param, "link=b");
assert.deepStrictEqual(param.cloneNode(), param);
```

</details>

## setValue

<details>
	<summary>展开</summary>

**param**: `string | true` 参数值  
设置参数值。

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
	<summary>展开</summary>

*加入的版本：1.11.0*

**returns**: `string` URL  
图片链接。

```js
// getUrl (main)
var link = Parser.parse("[[file:a|link=//a]]")
	.querySelector("image-parameter");
assert.equal(link, "link=//a");
assert.strictEqual(link.getUrl(), "https://a/");
```

</details>
