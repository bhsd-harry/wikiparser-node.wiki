<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [从 AstElement 继承的属性](#从-astelement-继承的属性)
	- [从 AstNode 继承的属性](#从-astnode-继承的属性)
	- [type ✅](#type)
- [Methods](#methods)
	- [从 AstElement 继承的方法](#从-astelement-继承的方法)
	- [从 AstNode 继承的方法](#从-astnode-继承的方法)
	- [buildLists](#buildlists)
	- [cloneNode](#clonenode)
	- [createComment](#createcomment)
	- [createElement](#createelement)
	- [createRange](#createrange)
	- [createTextNode](#createtextnode)
	- [expand](#expand)
	- [findEnclosingHtml](#findenclosinghtml)
	- [flatten](#flatten)
	- [getCategories](#getcategories)
	- [getPageName ✅](#getpagename)
	- [isInterwiki](#isinterwiki)
	- [lint ✅](#lint)
	- [normalizeTitle ✅](#normalizetitle)
	- [plainText](#plaintext)
	- [safeReplaceWith](#safereplacewith)
	- [section](#section)
	- [sections](#sections)
	- [setPageName ✅](#setpagename)
	- [solveConst](#solveconst)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [English](./Token-%28EN%29)

# 简介

这是所有特定维基语法对应[节点](./Tokens)的父类。Token 类的父类 [AstElement](./AstElement) 是仿照 [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) 类设计的。本页面仅介绍 Token 类新增的属性和方法。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#浏览器版本) 版本中可用。  

# Properties

## 从 [AstElement](./AstElement) 继承的属性

- [childElementCount](./AstElement#childelementcount)
- [children](./AstElement#children)
- [clientHeight](./AstElement#clientheight)
- [clientWidth](./AstElement#clientwidth)
- [embeds](./AstElement#embeds)
- [firstElementChild](./AstElement#firstelementchild)
- [hidden](./AstElement#hidden)
- [images](./AstElement#images)
- [lastElementChild](./AstElement#lastelementchild)
- [length ✅](./AstElement#length)
- [links](./AstElement#links)
- [outerText](./AstElement#outertext)
- [parentElement](./AstElement#parentelement)

## 从 [AstNode](./AstNode) 继承的属性

- [bold](./AstNode#bold)
- [childNodes ✅](./AstNode#childnodes)
- [eof](./AstNode#eof)
- [firstChild ✅](./AstNode#firstchild)
- [isConnected](./AstNode#isconnected)
- [italic](./AstNode#italic)
- [lastChild ✅](./AstNode#lastchild)
- [nextElementSibling](./AstNode#nextelementsibling)
- [nextSibling ✅](./AstNode#nextsibling)
- [offsetHeight ✅](./AstNode#offsetheight)
- [offsetLeft](./AstNode#offsetleft)
- [offsetTop](./AstNode#offsettop)
- [offsetWidth ✅](./AstNode#offsetwidth)
- [parentNode ✅](./AstNode#parentnode)
- [previousElementSibling](./AstNode#previouselementsibling)
- [previousSibling ✅](./AstNode#previoussibling)
- [style](./AstNode#style)

## type

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
[节点类型](./Tokens)。

```js
// type
var root = Parser.parse("");
assert.strictEqual(root.type, "root");
root.type = "plain";
assert.strictEqual(root.type, "plain");
```

</details>

# Methods

## 从 [AstElement](./AstElement) 继承的方法

- [append ✅](./AstElement#append)
- [caretPositionFromIndex ✅](./AstElement#caretpositionfromindex)
- [caretPositionFromPoint](./AstElement#caretpositionfrompoint)
- [closest ✅](./AstElement#closest)
- [elementFromIndex ✅](./AstElement#elementfromindex)
- [elementFromPoint ✅](./AstElement#elementfrompoint)
- [elementsFromIndex](./AstElement#elementsfromindex)
- [elementsFromPoint](./AstElement#elementsfrompoint)
- [getElementById](./AstElement#getelementbyid)
- [getElementByTypes](./AstElement#getelementbytypes)
- [getElementsByClassName](./AstElement#getelementsbyclassname)
- [getElementsByTagName](./AstElement#getelementsbytagname)
- [insertAt ✅](./AstElement#insertat)
- [insertBefore](./AstElement#insertbefore)
- [json 🌐](./AstElement#json)
- [matches](./AstElement#matches)
- [normalize](./AstElement#normalize)
- [prepend](./AstElement#prepend)
- [print 🌐](./AstElement#print)
- [querySelector ✅](./AstElement#queryselector)
- [querySelectorAll ✅](./AstElement#queryselectorall)
- [removeAt ✅](./AstElement#removeat)
- [removeChild](./AstElement#removechild)
- [replaceChildren](./AstElement#replacechildren)
- [setText ✅](./AstElement#settext)
- [text ✅](./AstElement#text)

## 从 [AstNode](./AstNode) 继承的方法

- [addEventListener](./AstNode#addeventlistener)
- [after](./AstNode#after)
- [before](./AstNode#before)
- [compareDocumentPosition](./AstNode#comparedocumentposition)
- [contains](./AstNode#contains)
- [destroy](./AstNode#destroy)
- [dispatchEvent](./AstNode#dispatchevent)
- [getAbsoluteIndex ✅](./AstNode#getabsoluteindex)
- [getAncestors](./AstNode#getancestors)
- [getFont](./AstNode#getfont)
- [getLine](./AstNode#getline)
- [getLines ✅](./AstNode#getlines)
- [getNextVisibleSibling](./AstNode#getnextvisiblesibling)
- [getPreviousVisibleSibling](./AstNode#getpreviousvisiblesibling)
- [getRelativeIndex ✅](./AstNode#getrelativeindex)
- [getRootNode ✅](./AstNode#getrootnode)
- [indexFromPos ✅](./AstNode#indexfrompos)
- [is ✅](./AstNode#is)
- [isEqualNode](./AstNode#isequalnode)
- [listEventListeners](./AstNode#listeventlisteners)
- [posFromIndex ✅](./AstNode#posfromindex)
- [remove](./AstNode#remove)
- [removeAllEventListeners](./AstNode#removealleventlisteners)
- [removeEventListener](./AstNode#removeeventlistener)
- [replaceWith](./AstNode#replacewith)

## buildLists

<details>
	<summary>展开</summary>

*移除的版本：2.0.0*

构建所有 `list-range` 节点。

```js
// buildLists (print)
var root = Parser.parse(";*#;a:b:c");
root.buildLists();
assert.deepStrictEqual(root.json(), {
	range: [0, 9],
	type: "root",
	childNodes: [
		{
			range: [0, 3],
			type: "list",
			childNodes: [
				{
					range: [0, 3],
					data: ";*#",
				},
			],
		},
		{
			range: [3, 7],
			type: "list-range",
			childNodes: [
				{
					range: [3, 4],
					type: "list",
					childNodes: [
						{
							range: [3, 4],
							data: ";",
						},
					],
				},
				{
					range: [4, 5],
					type: "list-range",
					childNodes: [
						{
							range: [4, 5],
							data: "a",
						},
					],
				},
				{
					range: [5, 6],
					type: "dd",
					indent: 1,
					childNodes: [
						{
							range: [5, 6],
							data: ":",
						},
					],
				},
				{
					range: [6, 7],
					type: "list-range",
					childNodes: [
						{
							range: [6, 7],
							data: "b",
						},
					],
				},
			],
		},
		{
			range: [7, 8],
			type: "dd",
			indent: 1,
			childNodes: [
				{
					range: [7, 8],
					data: ":",
				},
			],
		},
		{
			range: [8, 9],
			type: "list-range",
			childNodes: [
				{
					range: [8, 9],
					data: "c",
				},
			],
		},
	],
});
```

</details>

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。不同类型的节点采用了不同的深拷贝算法。

```js
// cloneNode (main)
var root = Parser.parse("<ref>a[[b]]</ref>"),
	token = root.querySelector("ext-inner"),
	cloned;
root.setPageName("A");
cloned = token.cloneNode();
assert.strictEqual(cloned.type, token.type);
assert.strictEqual(cloned.name, token.name);
assert.strictEqual(cloned.getPageName(), token.getPageName());
assert.deepStrictEqual(cloned, token);
```

</details>

## createComment

<details>
	<summary>展开</summary>

**param**: `string` 注释内容  
**returns**: [`CommentToken`](./CommentToken)  
生成一个 HTML 注释。

```js
// createComment (main)
var root = Parser.parse("");
assert.equal(root.createComment("a-->"), "<!--a--&gt;-->");
assert.equal(root.createComment(), "<!---->");
```

</details>

## createElement

<details>
	<summary>展开</summary>

**param**: `string` 标签名  
**param**: `{closing?: boolean, selfClosing?: boolean}` 选项  
**returns**: `Token`  
生成一个 [HTML 标签](./HtmlToken)或[扩展标签](./ExtToken)。

```js
// createElement (main)
var root = Parser.parse("");
assert.equal(
	root.createElement("includeonly"),
	"<includeonly></includeonly>",
);
assert.equal(
	root.createElement("includeonly", {selfClosing: true}),
	"<includeonly/>",
);
assert.equal(
	root.createElement("REF"),
	"<ref></ref>",
);
assert.equal(
	root.createElement("ref", {selfClosing: true}),
	"<ref/>",
);
assert.equal(
	root.createElement("li"),
	"<li>",
);
assert.equal(
	root.createElement("li", {closing: true}),
	"</li>",
);
assert.equal(
	root.createElement("li", {selfClosing: true}),
	"<li/>",
);
```

</details>

## createRange

<details>
	<summary>展开</summary>

**returns**: [`AstRange`](./AstRange)  
生成一个 `AstRange` 对象。

```js
// createRange (main)
var root = Parser.parse("text"),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 3);
assert.equal(range, "ex");
```

</details>

## createTextNode

<details>
	<summary>展开</summary>

**param**: `string` 文本内容  
**returns**: [`AstText`](./AstText)  
生成一个纯文本节点。

```js
// createTextNode (main)
var root = Parser.parse(""),
	text = root.createTextNode("a");
assert.strictEqual(text.type, "text");
assert.strictEqual(text.data, "a");
text = root.createTextNode();
assert.strictEqual(text.type, "text");
assert.strictEqual(text.data, "");
```

</details>

## expand

<details>
	<summary>展开</summary>

*加入的版本：1.10.0*

**returns**: `Token`  
展开模板和部分魔术字。

```js
// expand (main)
var root, copy;
Parser.templates.set(
	"Template:Link_start",
	`[[{{{1|<noinclude>Template:Link start]]</noinclude>}}}<noinclude>
{{doc}}</noinclude>`,
);
root = Parser.parse("{{link start|a}}b|c]]");
copy = root.expand();
assert.deepStrictEqual(copy.childNodes.map(({type}) => type), ["link"]);
assert.equal(copy, "[[ab|c]]");
```

</details>

## findEnclosingHtml

<details>
	<summary>展开</summary>

**param**: `string` HTML 标签名（可省略）  
**returns**: [`AstRange | undefined`](./AstRange)  
获取指定的外层HTML标签。注意[纯文本节点](./AstText)无法使用此方法。

```js
// findEnclosingHtml (main)
var root = Parser.parse("<p><b><li/><br><i>{{{|[[a]]}}}</b></p>"),
	arg = root.querySelector("arg"),
	link = arg.querySelector("link");
assert.equal(arg, "{{{|[[a]]}}}");
assert.equal(link, "[[a]]");
assert.strictEqual(root.findEnclosingHtml(), undefined);
assert.equal(
	arg.findEnclosingHtml(),
	"<b><li/><br><i>{{{|[[a]]}}}</b>",
);
assert.equal(
	arg.findEnclosingHtml("p"),
	"<p><b><li/><br><i>{{{|[[a]]}}}</b></p>",
);
assert.equal(
	link.findEnclosingHtml(),
	"<b><li/><br><i>{{{|[[a]]}}}</b>",
);
assert.equal(
	link.findEnclosingHtml("p"),
	"<p><b><li/><br><i>{{{|[[a]]}}}</b></p>",
);
```

</details>

## flatten

<details>
	<summary>展开</summary>

合并普通节点的普通子节点。

```js
// flatten (main)
var root = Parser.parse(""),
	plain = Parser.parse("a"),
	{firstChild} = plain;
root.append(plain);
root.flatten();
assert.strictEqual(root.lastChild, firstChild);
```

</details>

## getCategories

<details>
	<summary>展开</summary>

**returns**: `[string, string | undefined][]`  
获取全部分类及其排序关键词。

```js
// getCategories (main)
assert.deepStrictEqual(
	Parser.parse("[[category:a]][[category:b|c]]").getCategories(),
	[
		["Category:A", undefined],
		["Category:B", "c"],
	],
);
```

</details>

## getPageName

<details>
	<summary>✅ 展开</summary>

*加入的版本：2.4.0*

**returns**: `string | undefined`  
获取与节点关联的页面名称。如果未设置页面名称则为 `undefined`。

```js
// getPageName
var root = Parser.parse("");
assert.strictEqual(root.getPageName(), undefined);
root.setPageName("help:wiki parser#fragment");
assert.strictEqual(root.getPageName(), "Help:Wiki_parser");
```

</details>

## isInterwiki

<details>
	<summary>展开</summary>

**param**: `string` 链接标题  
**returns**: `RegExpExecArray | null`  
类似 [`Parser.isInterwiki`](./Parser#isinterwiki) 方法，但使用与当前节点相同的解析设置。

</details>

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

```js
// lint
var root = Parser.parse(`<br id=a>
<pre id=a/>
{|id=a
|}`);
assert.deepStrictEqual(root.lint(), [
	{
		rule: "no-duplicate",
		severity: "warning",
		message: "duplicate HTML id",
		startLine: 0,
		startCol: 4,
		startIndex: 4,
		endLine: 0,
		endCol: 8,
		endIndex: 8,
	},
	{
		rule: "no-duplicate",
		severity: "warning",
		message: "duplicate HTML id",
		startLine: 1,
		startCol: 5,
		startIndex: 15,
		endLine: 1,
		endCol: 9,
		endIndex: 19,
	},
	{
		rule: "no-duplicate",
		severity: "warning",
		message: "duplicate HTML id",
		startLine: 2,
		startCol: 2,
		startIndex: 24,
		endLine: 2,
		endCol: 6,
		endIndex: 28,
	},
]);
root = Parser.parse("[[category:a]][[category:a|b]]");
assert.deepStrictEqual(root.lint(), [
	{
		rule: "no-duplicate",
		severity: "warning",
		message: "duplicate category",
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
		suggestions: [
			{
				range: [0, 14],
				text: "",
				desc: "remove",
			},
		],
	},
	{
		rule: "no-duplicate",
		severity: "warning",
		message: "duplicate category",
		startLine: 0,
		startCol: 14,
		startIndex: 14,
		endLine: 0,
		endCol: 30,
		endIndex: 30,
		suggestions: [
			{
				range: [14, 30],
				text: "",
				desc: "remove",
			},
		],
	},
]);
root = Parser.parse(`<!-- lint-disable no-duplicate -->
[[category:a]][[category:a]]
<!-- lint-enable no-duplicate -->
<a> <!-- lint-disable-line -->
<!-- lint-disable-next-line no-duplicate, tag-like -->
[[category:a]][[category:a]]<a>`);
assert.deepStrictEqual(root.lint(), []);
Parser.lintConfig = {computeEditInfo: false};
root = Parser.parse("[[category:a]][[category:a]]");
assert.deepStrictEqual(root.lint(), [
	{
		rule: "no-duplicate",
		severity: "warning",
		message: "duplicate category",
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
	},
	{
		rule: "no-duplicate",
		severity: "warning",
		message: "duplicate category",
		startLine: 0,
		startCol: 14,
		startIndex: 14,
		endLine: 0,
		endCol: 28,
		endIndex: 28,
	},
]);
Parser.lintConfig = {fix: true};
root = Parser.parse("</br>");
assert.strictEqual(root.lint().output, "<br>");
```

</details>

## normalizeTitle

<details>
	<summary>✅ 展开</summary>

**param**: `string` 标题（含或不含命名空间前缀）  
**param**: `number` 命名空间，默认为 `0`  
**returns**: [`Title`](./Title)  
规范化页面标题。

```js
// normalizeTitle
var root = Parser.parse(""),
	title;
root.setPageName("Help:A/1");
title = root.normalizeTitle("../2");
assert.strictEqual(title.getTitle(), "Help:A/2");
```

</details>

## plainText

<details>
	<summary>展开</summary>

*加入的版本：2.0.0*

**param**: `boolean` 是否禁用换行  
**returns**: `string`  
提取节点的纯文本内容。此方法仅对空白符和换行符提供基本支持，且支持的扩展标签比 [`toHtml`](#tohtml) 少。

```js
// plainText (main)
var root = Parser.parse(`<div id="foo">
[[Bar|baz]]
</div>`);
root.type = "plain";
assert.strictEqual(
	root.plainText(),
	"\nbaz\n",
);
Parser.templates.set("Template:Dt", ";");
root = Parser.parse("a{{dt}}b:c");
assert.strictEqual(
	root.plainText(),
	"a\nb\nc",
);
```

</details>

## safeReplaceWith

<details>
	<summary>展开</summary>

**param**: `this` 待替换的节点  
一些具有特殊语法作用的节点只能使用这个方法替换为同类节点。注意需要使用这个方法的场合一般也需要搭配 [`AstNode#destroy`](./AstNode#destroy) 方法。

```js
// safeReplaceWith (main)
var {firstChild, lastChild: {lastChild}} = Parser.parse('<p><p lang="zh">'),
	attrs = lastChild.cloneNode(),
	error;
assert.equal(firstChild, "<p>");
assert.equal(lastChild, ' lang="zh"');
assert.equal(attrs, ' lang="zh"');
try {
	firstChild.lastChild.replaceWith(attrs);
} catch (e) {
	error = e;
}
assert.ok(error instanceof Error);
assert.equal(error.message, "HtmlToken cannot insert child nodes!");
firstChild.lastChild.safeReplaceWith(attrs);
```

</details>

## section

<details>
	<summary>展开</summary>

**param**: `number` 章节序号  
**returns**: [`AstRange`](./AstRange)  
获取指定章节。只可用于根节点。

```js
// section (main)
var root = Parser.parse("a\n==1==\nb\n===2===\nc\n==3==\nd");
assert.equal(root.section(0), "a\n");
assert.equal(root.section(1), "==1==\nb\n===2===\nc\n");
assert.equal(root.section(2), "===2===\nc\n");
assert.equal(root.section(3), "==3==\nd");

root = Parser.parse("a");
assert.equal(root.section(0), "a");
```

</details>

## sections

<details>
	<summary>展开</summary>

**returns**: [`AstRange[]`](./AstRange)  
获取全部章节（含序言），每个章节均是一个数组。只可用于根节点。

```js
// sections (main)
var root = Parser.parse("a\n==1==\nb\n===2===\nc\n==3==\nd"),
	[s0, s1, s2, s3] = root.sections();
assert.equal(s0, "a\n");
assert.equal(s1, "==1==\nb\n===2===\nc\n");
assert.equal(s2, "===2===\nc\n");
assert.equal(s3, "==3==\nd");

root = Parser.parse("a");
[s0] = root.sections();
assert.equal(s0, "a");
```

</details>

## setPageName

<details>
	<summary>✅ 展开</summary>

*加入的版本：2.4.0*

**param**: `string | undefined`  
设置与节点关联的页面名称。

```js
// setPageName
var root = Parser.parse("");
root.setPageName("help:wiki parser#fragment");
assert.strictEqual(root.getPageName(), "Help:Wiki_parser");
root.setPageName("|");
assert.strictEqual(root.getPageName(), undefined);
root.setPageName("");
assert.strictEqual(root.getPageName(), "");
root.setPageName();
assert.strictEqual(root.getPageName(), undefined);
```

</details>

## solveConst

<details>
	<summary>展开</summary>

**returns**: `Token`  
解析参变量和部分魔术字。

```js
// solveConst (main)
var root = Parser.parse(
		`{{{null}}}{{{|[[a]]}}}{{#if:||[//b]}}{{#switch:|#default={{c}}}}{{#switch:d|d|e=}}`,
	),
	copy = root.solveConst();
assert.deepStrictEqual(
	copy.childNodes.map(({type}) => type),
	["text", "link", "ext-link", "template"],
);
assert.deepStrictEqual(
	copy.childNodes.map(String),
	["{{{null}}}", "[[a]]", "[//b]", "{{c}}"],
);
```

</details>

## toHtml

<details>
	<summary>展开</summary>

*加入的版本：1.10.0*

**param**: `{redirect?: boolean, toc?: boolean, cats?: boolean, indicators?: boolean}` 控制是否包含特定元素的选项  
**returns**: `string`  
转换为 HTML。

```js
// toHtml (main)
var root = Parser.parse(`a

<!-- -->

b

[[category:1]]

c`);
assert.strictEqual(
	root.toHtml(),
	"<p>a\n</p><p><br>\nb\n</p><p>c\n</p>\n"
	+ `<div id="catlinks" class="catlinks"><div>`
	+ `<a href="/wiki/Special%3ACategories" title="Special:Categories">Categories</a>: `
	+ `<ul><li><a href="/wiki/Category%3A1" title="Category:1">1</a></li></ul>`
	+ "</div></div>",
);
assert.strictEqual(
	root.toHtml({cats: false}),
	"<p>a\n</p><p><br>\nb\n</p><p>c\n</p>",
);
Parser.templates.set("Template:Dt", ";");
root = Parser.parse("a\n\nb{{dt}}{{dt}}c:d");
assert.strictEqual(
	root.toHtml(),
	"<p>a\n</p><p>b\n</p>\n<dl><dt></dt>\n<dt>c</dt>\n<dd>d</dd></dl>",
);
```

</details>
