<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [type ✅](#type)
	- [images](#images)
	- [links](#links)
	- [embeds](#embeds)
- [Methods](#methods)
	- [safeReplaceWith](#safereplacewith)
	- [createComment](#createcomment)
	- [createElement](#createelement)
	- [createTextNode](#createtextnode)
	- [createRange](#createrange)
	- [caretPositionFromIndex](#caretpositionfromindex)
	- [caretPositionFromPoint](#caretpositionfrompoint)
	- [elementFromIndex](#elementfromindex)
	- [elementFromPoint](#elementfrompoint)
	- [elementsFromIndex](#elementsfromindex)
	- [elementsFromPoint](#elementsfrompoint)
	- [isInterwiki](#isinterwiki)
	- [cloneNode](#clonenode)
	- [sections](#sections)
	- [section](#section)
	- [findEnclosingHtml](#findenclosinghtml)
	- [getCategories](#getcategories)
	- [redoQuotes](#redoquotes)
	- [expand](#expand)
	- [solveConst](#solveconst)
	- [flatten](#flatten)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [English](./Token-%28EN%29)

# 简介

这是所有特定维基语法对应[节点](./Tokens)的父类。Token 类的父类 [AstElement](./AstElement) 是仿照 [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) 类设计的。本页面仅介绍 Token 类新增的属性和方法。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## type

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
[节点类型](./Tokens)。

```js
// type
assert.strictEqual(Parser.parse('').type, 'root');
```

</details>

## images

<details>
	<summary>展开</summary>

**type**: `Token[]`  
所有[图片节点](./FileToken)，只读。

```js
// images (main)
var root = Parser.parse('[[file:a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[file:a]]');
assert.deepStrictEqual(root.images, [firstChild]);
```

</details>

## links

<details>
	<summary>展开</summary>

**type**: `Token[]`  
所有[内链](./LinkToken)、[外链](./ExtLinkToken)、[自由外链](./MagicLinkToken)和[图片链接](./ImageParameterToken)，只读。

```js
// links (main)
var root = Parser.parse('[[a]][//b]http://c[[file:d|link=e]]'),
	{childNodes: [link, extLink, magicLink, {lastChild}]} = root;
assert.equal(link, '[[a]]');
assert.equal(extLink, '[//b]');
assert.equal(magicLink, 'http://c');
assert.equal(lastChild, 'link=e');
assert.deepStrictEqual(root.links, [
	link,
	extLink,
	magicLink,
	lastChild,
]);
```

</details>

## embeds

<details>
	<summary>展开</summary>

**type**: `Token[]`  
所有嵌入的[模板和模块](./TranscludeToken)，只读。

```js
// embeds (main)
var root = Parser.parse('{{a}}{{#invoke:b|c}}'),
	{firstChild, lastChild} = root;
assert.equal(firstChild, '{{a}}');
assert.equal(lastChild, '{{#invoke:b|c}}');
assert.deepStrictEqual(root.embeds, [firstChild, lastChild]);
```

</details>

# Methods

## safeReplaceWith

<details>
	<summary>展开</summary>

**param**: `this` 待替换的节点  
一些具有特殊语法作用的节点只能使用这个方法替换为同类节点。注意需要使用这个方法的场合一般也需要搭配 [`AstElement.prototype.destroy`](./AstElement#destroy) 方法。

```js
// safeReplaceWith (main)
var {firstChild, lastChild: {lastChild}} = Parser.parse('<p><p lang="zh">'),
	attrs = lastChild.cloneNode();
assert.equal(firstChild, '<p>');
assert.equal(lastChild, ' lang="zh"');
assert.equal(attrs, ' lang="zh"');
try {
	firstChild.lastChild.replaceWith(attrs);
} catch (e) {
	assert(e instanceof Error);
	assert.equal(e.message, 'HtmlToken cannot insert child nodes!');
}
firstChild.lastChild.safeReplaceWith(attrs);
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
var {firstChild} = Parser.parse('<!--a-->');
assert.equal(firstChild, '<!--a-->');
assert.deepStrictEqual(firstChild.createComment('a'), firstChild);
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
var root = Parser.parse('</p><ref/>'),
	{firstChild, lastChild} = root;
assert.equal(firstChild, '</p>');
assert.equal(lastChild, '<ref/>');
assert.deepStrictEqual(
	root.createElement('p', {closing: true}),
	firstChild,
);
assert.deepStrictEqual(
	root.createElement('ref', {selfClosing: true}),
	lastChild,
);
```

</details>

## createTextNode

<details>
	<summary>展开</summary>

**param**: `string`  
**returns**: [`AstText`](./AstText)  
生成一个纯文本节点。

```js
// createTextNode (main)
var root = Parser.parse('text');
assert.deepStrictEqual(root.createTextNode('text'), root.firstChild);
```

</details>

## createRange

<details>
	<summary>展开</summary>

**returns**: [`AstRange`](./AstRange)  
生成一个 `AstRange` 对象。

```js
// createRange (main)
var root = Parser.parse('text'),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 3);
assert.strictEqual(range.toString(), 'ex');
```

</details>

## caretPositionFromIndex

<details>
	<summary>展开</summary>

**param**: `number` 字符位置  
**returns**: `{offsetNode: AstNode, offset: number}`  
找到给定位置。

```js
// caretPositionFromIndex (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.deepStrictEqual(root.caretPositionFromIndex(1), {
	offsetNode: firstChild,
	offset: 1,
});
```

</details>

## caretPositionFromPoint

<details>
	<summary>展开</summary>

**param**: `number` 字符所在列  
**param**: `number` 字符所在行  
**returns**: `{offsetNode: AstNode, offset: number}`  
找到给定位置。

```js
// caretPositionFromPoint (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.deepStrictEqual(root.caretPositionFromPoint(1, 0), {
	offsetNode: firstChild,
	offset: 1,
});
```

</details>

## elementFromIndex

<details>
	<summary>展开</summary>

**param**: `number` 字符位置  
**returns**: [`AstNode`](./AstNode)  
找到给定位置所在的最外层节点。

```js
// elementFromIndex (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(root.elementFromIndex(1), firstChild);
```

</details>

## elementFromPoint

<details>
	<summary>展开</summary>

**param**: `number` 字符所在列  
**param**: `number` 字符所在行  
**returns**: [`AstNode`](./AstNode)  
找到给定位置所在的最外层节点。

```js
// elementFromPoint (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(root.elementFromPoint(1, 0), firstChild);
```

</details>

## elementsFromIndex

<details>
	<summary>展开</summary>

**param**: `number` 字符位置  
**returns**: [`AstNode[]`](./AstNode)  
找到给定位置所在的所有节点。

```js
// elementsFromIndex (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.deepStrictEqual(root.elementsFromIndex(1), [root, firstChild]);
```

</details>

## elementsFromPoint

<details>
	<summary>展开</summary>

**param**: `number` 字符行  
**param**: `number` 字符列  
**returns**: [`AstNode[]`](./AstNode)  
找到给定位置所在的所有节点。

```js
// elementsFromPoint (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.deepStrictEqual(root.elementsFromPoint(1, 0), [root, firstChild]);
```

</details>

## isInterwiki

<details>
	<summary>展开</summary>

**param**: `string` 链接标题  
**returns**: `RegExpExecArray | null`  
类似 [`Parser.isInterwiki`](./Parser#isinterwiki) 方法，但使用与当前节点相同的解析设置。
</details>

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。不同类型的节点采用了不同的深拷贝算法。
</details>

## sections

<details>
	<summary>展开</summary>

**returns**: [`AstRange[]`](./AstRange)  
获取全部章节（含序言），每个章节均是一个数组。只可用于根节点。

```js
// sections (main)
var root = Parser.parse('a\n==b==\nc'),
	[s1, s2] = root.sections(),
	{childNodes: [a, b, c]} = root;
assert.equal(a, 'a\n');
assert.equal(b, '==b==');
assert.equal(c, '\nc');
assert.deepStrictEqual(s1.startContainer, root);
assert.deepStrictEqual(s1.endContainer, root);
assert.equal(s1.startOffset, 0);
assert.equal(s1.endOffset, 1);
assert.deepStrictEqual(s2.startContainer, root);
assert.deepStrictEqual(s2.endContainer, root);
assert.equal(s2.startOffset, 1);
assert.equal(s2.endOffset, 3);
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
var root = Parser.parse('a\n==b==\nc'),
	section = root.section(1),
	{childNodes: [, b, c]} = root;
assert.equal(b, '==b==');
assert.equal(c, '\nc');
assert.deepStrictEqual(section.startContainer, root);
assert.deepStrictEqual(section.endContainer, root);
assert.equal(section.startOffset, 1);
assert.equal(section.endOffset, 3);
```

</details>

## findEnclosingHtml

<details>
	<summary>展开</summary>

**param**: `string` HTML 标签名（可省略）  
**returns**: `[HtmlToken, HtmlToken]`  
获取指定的外层HTML标签。注意[纯文本节点](./AstText)无法使用此方法。

```js
// findEnclosingHtml (main)
var {childNodes: [start, link, end]} = Parser.parse('<p>[[a]]</p>'),
	range = link.createRange();
assert.equal(start, '<p>');
assert.equal(link, '[[a]]');
assert.equal(end, '</p>');
range.setStartBefore(start);
range.setEndAfter(end);
assert.deepStrictEqual(link.findEnclosingHtml(), range);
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
	Parser.parse('[[category:a]][[category:b|c]]').getCategories(),
	[
		['Category:A', undefined],
		['Category:B', 'c'],
	],
);
```

</details>

## redoQuotes

<details>
	<summary>展开</summary>

重新解析单引号。

```js
// redoQuotes (main)
var root = Parser.parse("''[[a]]'''");
assert.deepStrictEqual(root.childNodes.map(String), [
	"''",
	'[[a]]',
	"'",
	"''",
]);
root.append("b''");
root.redoQuotes();
assert.deepStrictEqual(root.childNodes.map(String), [
	"''",
	'[[a]]',
	"'''",
	'b',
	"''",
]);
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
	'Template:Link_start',
	`[[{{{1|<noinclude>Template:Link start]]</noinclude>}}}<noinclude>
{{doc}}</noinclude>`,
);
root = Parser.parse('{{link start|a}}b|c]]');
copy = root.expand();
assert.deepStrictEqual(copy.childNodes.map(({type}) => type), ['link']);
assert.equal(copy, '[[ab|c]]');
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
	['text', 'link', 'ext-link', 'template'],
);
assert.deepStrictEqual(
	copy.childNodes.map(String),
	['{{{null}}}', '[[a]]', '[//b]', '{{c}}'],
);
```

</details>

## flatten

<details>
	<summary>展开</summary>

合并普通节点的普通子节点。

```js
// flatten (main)
var root = Parser.parse(''),
	plain = Parser.parse('a'),
	{firstChild} = plain;
root.append(plain);
root.flatten();
assert.strictEqual(root.lastChild, firstChild);
```

</details>

## toHtml

<details>
	<summary>展开</summary>

*加入的版本: 1.10.0*

**param**: `boolean` 是否禁用换行  
**returns**: `string`  
转换为 HTML。

```js
// toHtml (main)
var root;
Parser.templates.set('Template:Dt', ';');
root = Parser.parse('#{{dt}}*{{dt}}a:b:c');
assert.strictEqual(
	root.toHtml(),
	`<ol><li><dl><dt><ul><li><dl><dt>a</dt></dl><dl><dd>b</dd></dl></li></ul></dt></dl><dl><dd>c</dd></dl></li></ol>`,
);
```

</details>
