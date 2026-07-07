<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [innerText ✅](#innertext)
	- [link ✅](#link)
	- [protocol](#protocol)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [getUrl ✅](#geturl)
	- [cloneNode](#clonenode)
	- [setTarget](#settarget)
	- [isParamValue](#isparamvalue)
	- [escape](#escape)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [English](./MagicLinkToken-%28EN%29)

# 简介

自由外链。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## innerText

<details>
	<summary>✅ 展开</summary>

*加入的版本：1.10.0*

**type**: `string`  
链接文本，只读。

```js
// innerText
var {firstChild} = Parser.parse("ftp://a");
assert.strictEqual(firstChild.innerText, "ftp://a");
```

</details>

## link

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
外链。在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中为只读属性。

```js
// link
var {firstChild} = Parser.parse("ftp://a");
assert.strictEqual(firstChild.link, "ftp://a");
```

```js
// link (main)
var {firstChild} = Parser.parse("ftp://a");
firstChild.link = "https://b";
assert.equal(firstChild, "https://b");
```

</details>

## protocol

<details>
	<summary>展开</summary>

**type**: `string`  
外链协议。

```js
// protocol (main)
var {firstChild} = Parser.parse("ftp://a");
assert.strictEqual(firstChild.protocol, "ftp://");
firstChild.protocol = "https://";
assert.equal(firstChild, "https://a");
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
var {firstChild} = Parser.parse("http://a。b");
assert.equal(firstChild, "http://a。b");
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: "unterminated-url",
		severity: "warning",
		message: "full-width punctuation in URL",
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 10,
		endIndex: 10,
		suggestions: [
			{
				desc: "whitespace",
				range: [8, 8],
				text: " ",
			},
			{
				desc: "encode",
				range: [8, 9],
				text: "%E3%80%82",
			},
		],
	},
]);
```

</details>

## getUrl

<details>
	<summary>✅ 展开</summary>

**returns**: `URL`  
获取网址。

```js
// getUrl
var {firstChild} = Parser.parse("http://a");
assert.deepStrictEqual(firstChild.getUrl(), new URL("http://a/"));
```

</details>

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {firstChild} = Parser.parse("http://a");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setTarget

<details>
	<summary>展开</summary>

**param**: `string | URL` 含协议的网址  
设置外链目标。

```js
// setTarget (main)
var {firstChild} = Parser.parse("http://a");
firstChild.setTarget("https://b");
assert.equal(firstChild, "https://b");
```

</details>

## isParamValue

<details>
	<summary>展开</summary>

**returns**: `boolean`  
是否是模板或魔术字参数。

```js
// isParamValue (main)
var link = Parser.parse("{{a|http://a}}").querySelector("free-ext-link");
assert.equal(link, "http://a");
assert.ok(link.isParamValue());
```

</details>

## escape

<details>
	<summary>展开</summary>

*加入的版本：1.1.4*

转义 `=`。

```js
// escape (main)
var {firstChild} = Parser.parse("http://a/b?c=");
assert.equal(firstChild, "http://a/b?c=");
firstChild.escape();
assert.equal(firstChild, "http://a/b?c{{=}}");
```

</details>

## toHtml

<details>
	<summary>展开</summary>

*加入的版本：1.10.0*

**returns**: `string`  
转换为 HTML。

```js
// toHtml (main)
var {firstChild} = Parser.parse("ftp://a");
assert.strictEqual(
	firstChild.toHtml(),
	'<a rel="nofollow" class="external free" href="ftp://a/">ftp://a</a>',
);
({firstChild} = Parser.parse("ISBN 1-2-3-4-5-6-7-8-9-0"));
assert.strictEqual(
	firstChild.toHtml(),
	`<a href="/wiki/Special%3ABookSources%2F1234567890" class="internal mw-magiclink-isbn">ISBN 1-2-3-4-5-6-7-8-9-0</a>`,
);
({firstChild} = Parser.parse("PMID 1"));
assert.strictEqual(
	firstChild.toHtml(),
	`<a class="external mw-magiclink-pmid" rel="nofollow" href="https://www.ncbi.nlm.nih.gov/pubmed/1?dopt=Abstract">PMID 1</a>`,
);
({firstChild} = Parser.parse("RFC 1"));
assert.strictEqual(
	firstChild.toHtml(),
	`<a class="external mw-magiclink-rfc" rel="nofollow" href="https://datatracker.ietf.org/doc/html/rfc1">RFC 1</a>`,
);
```

</details>
