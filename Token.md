<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [从 AstElement 继承的属性](#从-astelement-继承的属性)
	- [从 AstNode 继承的属性](#从-astnode-继承的属性)
	- [pageName ✅](#pagename)
	- [type ✅](#type)
- [Methods](#methods)
	- [从 AstElement 继承的方法](#从-astelement-继承的方法)
	- [从 AstNode 继承的方法](#从-astnode-继承的方法)
	- [safeReplaceWith](#safereplacewith)
	- [createComment](#createcomment)
	- [createElement](#createelement)
	- [createTextNode](#createtextnode)
	- [createRange](#createrange)
	- [isInterwiki](#isinterwiki)
	- [cloneNode](#clonenode)
	- [sections](#sections)
	- [section](#section)
	- [findEnclosingHtml](#findenclosinghtml)
	- [getCategories](#getcategories)
	- [expand](#expand)
	- [solveConst](#solveconst)
	- [flatten](#flatten)
	- [toHtml](#tohtml)
	- [buildLists](#buildlists)

</details>

# Other Languages

- [English](./Token-%28EN%29)

# 简介

这是所有特定维基语法对应[节点](./Tokens)的父类。Token 类的父类 [AstElement](./AstElement) 是仿照 [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) 类设计的。本页面仅介绍 Token 类新增的属性和方法。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  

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
- [font](./AstNode#font)
- [isConnected](./AstNode#isconnected)
- [italic](./AstNode#italic)
- [lastChild ✅](./AstNode#lastchild)
- [nextElementSibling](./AstNode#nextelementsibling)
- [nextSibling ✅](./AstNode#nextsibling)
- [nextVisibleSibling](./AstNode#nextvisiblesibling)
- [offsetHeight ✅](./AstNode#offsetheight)
- [offsetLeft](./AstNode#offsetleft)
- [offsetTop](./AstNode#offsettop)
- [offsetWidth ✅](./AstNode#offsetwidth)
- [parentNode ✅](./AstNode#parentnode)
- [previousElementSibling](./AstNode#previouselementsibling)
- [previousSibling ✅](./AstNode#previoussibling)
- [previousVisibleSibling](./AstNode#previousvisiblesibling)
- [style](./AstNode#style)

## pageName

<details>
	<summary>✅ 展开</summary>

*加入的版本：1.29.0*

**type**: `string | undefined`  
与节点关联的页面名称。如果未设置页面名称则为 `undefined`。

```js
// pageName
var root = Parser.parse('');
assert.strictEqual(root.pageName, undefined);
root.pageName = 'wikiParser#';
assert.strictEqual(root.pageName, 'WikiParser');
root.pageName = '|';
assert.strictEqual(root.pageName, undefined);
```

</details>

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
- [lint ✅](./AstElement#lint)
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
- [getLine](./AstNode#getline)
- [getLines ✅](./AstNode#getlines)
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

## safeReplaceWith

<details>
	<summary>展开</summary>

**param**: `this` 待替换的节点  
一些具有特殊语法作用的节点只能使用这个方法替换为同类节点。注意需要使用这个方法的场合一般也需要搭配 [`AstNode.prototype.destroy`](./AstNode#destroy) 方法。

```js
// safeReplaceWith (main)
var {firstChild, lastChild: {lastChild}} = Parser.parse('<p><p lang="zh">'),
	attrs = lastChild.cloneNode(),
	error;
assert.equal(firstChild, '<p>');
assert.equal(lastChild, ' lang="zh"');
assert.equal(attrs, ' lang="zh"');
try {
	firstChild.lastChild.replaceWith(attrs);
} catch (e) {
	error = e;
}
assert.ok(error instanceof Error);
assert.equal(error.message, 'HtmlToken cannot insert child nodes!');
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
assert.equal(range, 'ex');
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

*加入的版本：1.10.0*

**param**: `boolean` 是否禁用换行  
**returns**: `string`  
转换为 HTML。

```js
// toHtml (main)
var root;
Parser.templates.set('Template:Dt', ';');
root = Parser.parse('{{dt}}{{dt}}a:b');
assert.strictEqual(
	root.toHtml(),
	'<dl><dt></dt>\n<dt>a</dt>\n<dd>b</dd></dl>',
);
```

</details>

## buildLists

<details>
	<summary>展开</summary>

*加入的版本：1.17.1*

构建所有 `list-range` 节点。

```js
// buildLists (main)
var root = Parser.parse(';*#;a:b:c');
root.buildLists();
assert.deepStrictEqual(root.json(), {
	range: [0, 9],
	type: 'root',
	childNodes: [
		{
			range: [0, 3],
			type: 'list',
			childNodes: [
				{
					range: [0, 3],
					data: ';*#',
				},
			],
		},
		{
			range: [3, 7],
			type: 'list-range',
			childNodes: [
				{
					range: [3, 4],
					type: 'list',
					childNodes: [
						{
							range: [3, 4],
							data: ';',
						},
					],
				},
				{
					range: [4, 5],
					type: 'list-range',
					childNodes: [
						{
							range: [4, 5],
							data: 'a',
						},
					],
				},
				{
					range: [5, 6],
					type: 'dd',
					indent: 1,
					childNodes: [
						{
							range: [5, 6],
							data: ':',
						},
					],
				},
				{
					range: [6, 7],
					type: 'list-range',
					childNodes: [
						{
							range: [6, 7],
							data: 'b',
						},
					],
				},
			],
		},
		{
			range: [7, 8],
			type: 'dd',
			indent: 1,
			childNodes: [
				{
					range: [7, 8],
					data: ':',
				},
			],
		},
		{
			range: [8, 9],
			type: 'list-range',
			childNodes: [
				{
					range: [8, 9],
					data: 'c',
				},
			],
		},
	],
});
```

</details>
