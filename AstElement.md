<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [childElementCount](#childelementcount)
	- [children](#children)
	- [clientHeight](#clientheight)
	- [clientWidth](#clientwidth)
	- [embeds](#embeds)
	- [firstElementChild](#firstelementchild)
	- [hidden](#hidden)
	- [images](#images)
	- [lastElementChild](#lastelementchild)
	- [length ✅](#length)
	- [links](#links)
	- [outerText](#outertext)
	- [parentElement](#parentelement)
- [Methods](#methods)
	- [append ✅](#append)
	- [caretPositionFromIndex ✅](#caretpositionfromindex)
	- [caretPositionFromPoint](#caretpositionfrompoint)
	- [closest ✅](#closest)
	- [elementFromIndex ✅](#elementfromindex)
	- [elementFromPoint ✅](#elementfrompoint)
	- [elementsFromIndex](#elementsfromindex)
	- [elementsFromPoint](#elementsfrompoint)
	- [getElementById](#getelementbyid)
	- [getElementByTypes](#getelementbytypes)
	- [getElementsByClassName](#getelementsbyclassname)
	- [getElementsByTagName](#getelementsbytagname)
	- [insertAt ✅](#insertat)
	- [insertBefore](#insertbefore)
	- [json 🌐](#json)
	- [lint ✅](#lint)
	- [matches](#matches)
	- [normalize](#normalize)
	- [prepend](#prepend)
	- [print 🌐](#print)
	- [querySelector ✅](#queryselector)
	- [querySelectorAll ✅](#queryselectorall)
	- [removeAt ✅](#removeat)
	- [removeChild](#removechild)
	- [replaceChildren](#replacechildren)
	- [setText ✅](#settext)
	- [text ✅](#text)

</details>

# Other Languages

- [English](./AstElement-%28EN%29)

# 简介

AstElement 是[非纯文本节点](./Token)的父类，仿照 [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) 类设计，属性和方法也和 HTMLElement 类非常相似。这个类继承了 [AstNode](./AstNode) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## childElementCount

<details>
	<summary>展开</summary>

**type**: `number`  
非文本子节点总数，只读。

```js
// childElementCount (main)
assert.strictEqual(Parser.parse("[[a]]b").childElementCount, 1);
```

</details>

## children

<details>
	<summary>展开</summary>

**type**: [`Token[]`](./Token)  
全部非文本子节点，只读。

```js
// children (main)
var root = Parser.parse("[[a]]b"),
	{firstChild} = root;
assert.equal(firstChild, "[[a]]");
assert.deepStrictEqual(root.children, [firstChild]);
```

</details>

## clientHeight

<details>
	<summary>展开</summary>

**type**: `number`  
内部高度，仅当内部文本 `innerText` 属性有定义时存在，只读。

```js
// clientHeight (main)
var root = Parser.parse("<pre>a\nb</pre>"),
	{firstChild} = root;
assert.equal(firstChild, "<pre>a\nb</pre>");
assert.strictEqual(firstChild.innerText, "a\nb");
assert.strictEqual(root.innerText, undefined);
assert.strictEqual(firstChild.clientHeight, 2);
assert.strictEqual(root.clientHeight, undefined);
```

</details>

## clientWidth

<details>
	<summary>展开</summary>

**type**: `number`  
内部宽度，仅当内部文本 `innerText` 属性有定义时存在，只读。

```js
// clientWidth (main)
var root = Parser.parse("<pre>ab\nc</pre>"),
	{firstChild} = root;
assert.equal(firstChild, "<pre>ab\nc</pre>");
assert.strictEqual(firstChild.innerText, "ab\nc");
assert.strictEqual(root.innerText, undefined);
assert.strictEqual(firstChild.clientWidth, 1);
assert.strictEqual(root.clientWidth, undefined);
```

</details>

## embeds

<details>
	<summary>展开</summary>

**type**: [`Token[]`](./Token)  
所有嵌入的[模板和模块](./TranscludeToken)，只读。

```js
// embeds (main)
var root = Parser.parse("{{a}}{{#invoke:b|c}}"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "{{a}}");
assert.equal(lastChild, "{{#invoke:b|c}}");
assert.deepStrictEqual(root.embeds, [firstChild, lastChild]);
```

</details>

## firstElementChild

<details>
	<summary>展开</summary>

**type**: [`Token`](./Token)  
首位非文本子节点，只读。

```js
// firstElementChild (main)
var root = Parser.parse("b[[a]]"),
	{lastChild} = root;
assert.equal(lastChild, "[[a]]");
assert.strictEqual(root.firstElementChild, lastChild);
```

</details>

## hidden

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否不可见，只读。

```js
// hidden (main)
var root = Parser.parse("<!--a-->__nocc__"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "<!--a-->");
assert.equal(lastChild, "__nocc__");
assert.ok(firstChild.hidden);
assert.ok(lastChild.hidden);
assert.ok(root.hidden);
```

</details>

## images

<details>
	<summary>展开</summary>

**type**: [`Token[]`](./Token)  
所有[图片节点](./FileToken)，只读。

```js
// images (main)
var root = Parser.parse(
		"[[file:a]]<gallery>b</gallery><imagemap>file:c</imagemap>",
	),
	{
		childNodes: [
			file,
			{lastChild: {firstChild: gallery}},
			{lastChild: {firstChild: imagemap}},
		],
	} = root;
assert.equal(file, "[[file:a]]");
assert.equal(gallery, "b");
assert.equal(imagemap, "file:c");
assert.deepStrictEqual(root.images, [file, gallery, imagemap]);
```

</details>

## lastElementChild

<details>
	<summary>展开</summary>

**type**: [`Token`](./Token)  
末位非文本子节点，只读。

```js
// lastElementChild (main)
var root = Parser.parse("[[a]]b"),
	{firstChild} = root;
assert.equal(firstChild, "[[a]]");
assert.strictEqual(root.lastElementChild, firstChild);
```

</details>

## length

<details>
	<summary>✅ 展开</summary>

**type**: `number`  
子节点总数。在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中为只读属性。

```js
// length
assert.strictEqual(Parser.parse("[[a]]b").length, 2);
```

```js
// length (main)
var root = Parser.parse("[[a]]b");
root.length = 1;
assert.equal(root, "[[a]]");
```

</details>

## links

<details>
	<summary>展开</summary>

**type**: [`Token[]`](./Token)  
所有[内链](./LinkToken)、[外链](./ExtLinkToken)、[自由外链](./MagicLinkToken)和[图片链接](./ImageParameterToken)，只读。

```js
// links (main)
var root = Parser.parse(
		"#redirect [[x]]\n[[a]][//b]http://c PMID 1[[file:d|link=[[e]]]]",
	),
	{
		childNodes: [
			{lastChild: redirect},
			link,
			extLink,
			freeExtLink,,
			magicLink,
			{lastChild: imageLink},
		],
	} = root;
assert.equal(redirect, "[[x]]");
assert.equal(link, "[[a]]");
assert.equal(extLink, "[//b]");
assert.equal(freeExtLink, "http://c");
assert.equal(magicLink, "PMID 1");
assert.equal(imageLink, "link=[[e]]");
assert.deepStrictEqual(root.links, [
	redirect,
	link,
	extLink,
	freeExtLink,
	magicLink,
	imageLink,
]);
```

</details>

## outerText

<details>
	<summary>展开</summary>

**type**: `string`  
等效 [text](#text) 方法的返回值，只读。

```js
// outerText (main)
assert.strictEqual(
	Parser.parse("<!--a-->b{{c|__nocc__}}").outerText,
	"b{{c|}}",
);
```

</details>

## parentElement

<details>
	<summary>展开</summary>

**type**: [`Token`](./Token)  
父节点，即 [`parentNode`](./AstNode#parentnode) 属性的别名，只读。

```js
// parentElement (main)
var root = Parser.parse("[[a]]"),
	{firstChild} = root;
assert.equal(firstChild, "[[a]]");
assert.strictEqual(firstChild.parentElement, root);
assert.strictEqual(root.parentElement, undefined);
```

</details>

# Methods

## append

<details>
	<summary>✅ 展开</summary>

**param**: `AstNode | string` 插入节点  
在末尾批量插入子节点。

```js
// append
var root = Parser.parse("a");
root.append("b", "c");
assert.equal(root, "abc");
```

</details>

## caretPositionFromIndex

<details>
	<summary>✅ 展开</summary>

**param**: `number` 字符位置  
**returns**: `{offsetNode: AstNode, offset: number}`  
找到给定位置。

```js
// caretPositionFromIndex
var root = Parser.parse("[[a]]bb[[c]]"),
	{firstChild, lastChild} = root,
	{nextSibling, firstChild: {firstChild: target}} = firstChild;
assert.equal(firstChild, "[[a]]");
assert.equal(target, "a");
assert.equal(nextSibling, "bb");
assert.equal(lastChild, "[[c]]");
assert.deepStrictEqual(root.caretPositionFromIndex(1), {
	offsetNode: firstChild,
	offset: 1,
});
assert.deepStrictEqual(root.caretPositionFromIndex(2), {
	offsetNode: target,
	offset: 0,
});
assert.deepStrictEqual(root.caretPositionFromIndex(5), {
	offsetNode: firstChild,
	offset: 5,
});
assert.deepStrictEqual(root.caretPositionFromIndex(6), {
	offsetNode: nextSibling,
	offset: 1,
});
assert.deepStrictEqual(root.caretPositionFromIndex(7), {
	offsetNode: lastChild,
	offset: 0,
});
assert.deepStrictEqual(root.caretPositionFromIndex(-1), {
	offsetNode: lastChild,
	offset: 4,
});
assert.deepStrictEqual(root.caretPositionFromIndex(13), undefined);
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
var root = Parser.parse("[[a]]\nb[[c]]"),
	{firstChild, lastChild} = root,
	{nextSibling, firstChild: {firstChild: target}} = firstChild;
assert.equal(firstChild, "[[a]]");
assert.equal(target, "a");
assert.equal(nextSibling, "\nb");
assert.equal(lastChild, "[[c]]");
assert.deepStrictEqual(root.caretPositionFromPoint(1, 0), {
	offsetNode: firstChild,
	offset: 1,
});
assert.deepStrictEqual(root.caretPositionFromPoint(2, 0), {
	offsetNode: target,
	offset: 0,
});
assert.deepStrictEqual(root.caretPositionFromPoint(5, 0), {
	offsetNode: firstChild,
	offset: 5,
});
assert.deepStrictEqual(root.caretPositionFromPoint(0, 1), {
	offsetNode: nextSibling,
	offset: 1,
});
assert.deepStrictEqual(root.caretPositionFromPoint(1, 1), {
	offsetNode: lastChild,
	offset: 0,
});
assert.deepStrictEqual(root.caretPositionFromPoint(0, 2), undefined);
```

</details>

## closest

<details>
	<summary>✅ 展开</summary>

**param**: `string` [选择器](./Selector)  
最近的祖先节点。这是一个 TypeScript [泛型函数](https://www.typescriptlang.org/docs/handbook/2/generics.html)。

TypeScript 示例：

```typescript
import type {LinkToken} from "wikiparser-node";
const {firstElementChild: link} = Parser.parse("[[a]]"),
	{firstElementChild} = link!;
firstElementChild!.closest<LinkToken>("link") satisfies LinkToken | undefined;
```

JavaScript 示例：

```js
// closest
var root = Parser.parse("[[a]]"),
	{firstChild: link} = root,
	{firstChild} = link;
assert.equal(link, "[[a]]");
assert.strictEqual(firstChild.closest("root"), root);
assert.strictEqual(firstChild.closest("root, link"), link);
```

```js
// closest (main)
var root = Parser.parse("[[a]]"),
	{firstChild: link} = root,
	{firstChild} = link;
assert.equal(link, "[[a]]");
assert.strictEqual(firstChild.closest("link#A"), link);
assert.strictEqual(firstChild.closest("root, link#B"), root);
```

</details>

## elementFromIndex

<details>
	<summary>✅ 展开</summary>

**param**: `number` 字符位置  
**returns**: [`Token`](./Token)  
找到给定位置所在的最外层节点。

```js
// elementFromIndex
var root = Parser.parse("[[a]]bb"),
	{firstChild, lastChild} = root,
	{firstChild: target} = firstChild;
assert.equal(firstChild, "[[a]]");
assert.equal(target, "a");
assert.equal(lastChild, "bb");
assert.strictEqual(root.elementFromIndex(1), firstChild);
assert.strictEqual(root.elementFromIndex(2), target);
assert.strictEqual(root.elementFromIndex(6), root);
```

</details>

## elementFromPoint

<details>
	<summary>✅ 展开</summary>

**param**: `number` 字符所在列  
**param**: `number` 字符所在行  
**returns**: [`Token`](./Token)  
找到给定位置所在的最外层节点。

```js
// elementFromPoint
var root = Parser.parse("[[a]]\nb"),
	{firstChild, lastChild} = root,
	{firstChild: target} = firstChild;
assert.equal(firstChild, "[[a]]");
assert.equal(target, "a");
assert.equal(lastChild, "\nb");
assert.strictEqual(root.elementFromPoint(1, 0), firstChild);
assert.strictEqual(root.elementFromPoint(2, 0), target);
assert.strictEqual(root.elementFromPoint(0, 1), root);
```

</details>

## elementsFromIndex

<details>
	<summary>展开</summary>

**param**: `number` 字符位置  
**returns**: [`Token[]`](./Token)  
找到给定位置所在的所有节点。

```js
// elementsFromIndex (main)
var root = Parser.parse("[[a]]bb"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "[[a]]");
assert.equal(lastChild, "bb");
assert.deepStrictEqual(root.elementsFromIndex(1), [root, firstChild]);
assert.deepStrictEqual(root.elementsFromIndex(6), [root]);
assert.deepStrictEqual(root.elementsFromIndex(8), []);
```

</details>

## elementsFromPoint

<details>
	<summary>展开</summary>

**param**: `number` 字符行  
**param**: `number` 字符列  
**returns**: [`Token[]`](./Token)  
找到给定位置所在的所有节点。

```js
// elementsFromPoint (main)
var root = Parser.parse("[[a]]\nb"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "[[a]]");
assert.equal(lastChild, "\nb");
assert.deepStrictEqual(root.elementsFromPoint(1, 0), [root, firstChild]);
assert.deepStrictEqual(root.elementsFromPoint(0, 1), [root]);
```

</details>

## getElementById

<details>
	<summary>展开</summary>

**param**: `string` id 名  
**returns**: [`Token`](./Token)  
`id` 选择器。

```js
// getElementById (main)
var root = Parser.parse("<p id=a><b id=a>"),
	{firstChild} = root;
assert.equal(firstChild, "<p id=a>");
assert.strictEqual(root.getElementById("a"), firstChild);
```

</details>

## getElementByTypes

<details>
	<summary>展开</summary>

**param**: `string` 以`,`分隔的[节点类型](./Tokens)  
**returns**: [`Token`](./Token)  
类型选择器。这是一个 TypeScript [泛型函数](https://www.typescriptlang.org/docs/handbook/2/generics.html)。

TypeScript 示例：

```typescript
import type {LinkToken, HtmlToken} from "wikiparser-node";
const root = Parser.parse("[[a]]<i>");
root.getElementByTypes<LinkToken | HtmlToken>(
	"html, link",
) satisfies LinkToken | HtmlToken | undefined;
```

JavaScript 示例：

```js
// getElementByTypes (main)
var root = Parser.parse("[[a]]<i>"),
	{firstChild} = root;
assert.equal(firstChild, "[[a]]");
assert.strictEqual(root.getElementByTypes("html, link"), firstChild);
```

</details>

## getElementsByClassName

<details>
	<summary>展开</summary>

**param**: `string` 类名之一  
**returns**: [`Token[]`](./Token)  
类选择器。

```js
// getElementsByClassName (main)
var root = Parser.parse(`{|class="a b"
|}<p class="a c"><pre class="a d"></pre>`),
	{childNodes: [table, html, ext]} = root;
assert.equal(table, '{|class="a b"\n|}');
assert.equal(table.childNodes[1], 'class="a b"');
assert.equal(html, '<p class="a c">');
assert.equal(html.firstChild, ' class="a c"');
assert.equal(ext, '<pre class="a d"></pre>');
assert.equal(ext.firstChild, ' class="a d"');
assert.deepStrictEqual(root.getElementsByClassName("a"), [
	table,
	table.childNodes[1],
	html,
	html.firstChild,
	ext,
	ext.firstChild,
]);
```

</details>

## getElementsByTagName

<details>
	<summary>展开</summary>

**param**: `string` 标签名  
**returns**: [`Token[]`](./Token)  
标签名选择器。这是一个 TypeScript [泛型函数](https://www.typescriptlang.org/docs/handbook/2/generics.html)。

TypeScript 示例：

```typescript
import type {ExtToken} from "wikiparser-node";
const root = Parser.parse("<pre></pre>");
root.getElementsByTagName<ExtToken>("pre") satisfies ExtToken[];
```

JavaScript 示例：

```js
// getElementsByTagName (main)
var root = Parser.parse("<pre></pre></pre>"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "<pre></pre>");
assert.equal(lastChild, "</pre>");
assert.deepStrictEqual(root.getElementsByTagName("pre"), [
	firstChild,
	lastChild,
]);
```

</details>

## insertAt

<details>
	<summary>✅ 展开</summary>

**param**: `AstNode | string` 待插入的子节点  
**param**: `number` 插入位置  
**returns**: [`AstNode`](./AstNode)  
插入子节点。

```js
// insertAt
var root = Parser.parse("a");
root.insertAt("b", 0);
assert.equal(root, "ba");
root = Parser.parse("a");
root.insertAt("c", -1);
assert.equal(root, "ca");
```

```js
// insertAt (main)
var a = Parser.parse("a"),
	b = Parser.parse("b");
a.insertAt(b.firstChild);
assert.equal(a, "ab");
assert.equal(b, "");
```

</details>

## insertBefore

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 插入节点  
**param**: [`AstNode`](./AstNode) 指定位置处的子节点  
在指定位置前插入子节点。

```js
// insertBefore (main)
var root = Parser.parse("a");
root.insertBefore("b");
assert.equal(root, "ab");
root.insertBefore("c", root.lastChild);
assert.equal(root, "acb");
```

</details>

## json

<details>
	<summary>🌐 展开</summary>

**param**: `string` 文件名  
**param**: `number` 搜索深度  
将语法树保存为 JSON。保存的 JSON 文件都在 WikiParser-Node 的 `printed/` 路径下。

```js
// json (print)
var root = Parser.parse("<!-- a -->");
assert.deepStrictEqual(root.json(), {
	range: [0, 10],
	type: "root",
	childNodes: [
		{
			range: [0, 10],
			type: "comment",
			closed: true,
			childNodes: [
				{
					range: [4, 7],
					data: " a ",
				},
			],
		},
	],
});
assert.deepStrictEqual(root.json(undefined, 1), {
	range: [0, 10],
	type: "root",
	childNodes: [
		{
			range: [0, 10],
			type: "comment",
			closed: true,
			childNodes: [],
		},
	],
});
assert.deepStrictEqual(root.json(undefined, 0), {
	range: [0, 10],
	type: "root",
	childNodes: [],
});
```

</details>

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[] & {output?: string}`](./types#linterror)  
报告潜在语法错误，详见各类型[节点](./Tokens)的文档。

</details>

## matches

<details>
	<summary>展开</summary>

**param**: `string` 选择器  
**returns**: `boolean`  
检查是否符合[选择器](./Selector)。这是一个 TypeScript [类型谓词](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates)。

TypeScript 示例：

```typescript
import type {HtmlToken} from "wikiparser-node";
const {firstElementChild} = Parser.parse("<br/>");
if (firstElementChild!.matches<HtmlToken>("html")) {
	firstElementChild satisfies HtmlToken;
}
```

JavaScript 示例：

```js
// matches (main)
var {firstChild} = Parser.parse("<br/>");
assert.ok(firstChild.matches("root > :is(#br[selfClosing])"));
```

</details>

## normalize

<details>
	<summary>展开</summary>

合并相邻的文本子节点。

```js
// normalize (main)
var root = Parser.parse("[[a]]");
root.append("");
assert.strictEqual(root.length, 2);
root.normalize();
assert.strictEqual(root.length, 1);

root = Parser.parse("a");
root.prepend("b");
assert.strictEqual(root.length, 2);
root.normalize();
assert.strictEqual(root.length, 1);
```

</details>

## prepend

<details>
	<summary>展开</summary>

**param**: `AstNode | string` 插入节点  
在开头批量插入子节点。

```js
// prepend (main)
var root = Parser.parse("a");
root.prepend("b", "c");
assert.equal(root, "bca");
```

</details>

## print

<details>
	<summary>🌐 展开</summary>

**returns**: `string`  
以HTML格式输出，详见各类型[节点](./Tokens)的文档。

```js
// print (print)
var {firstChild} = Parser.parse("<!-- a -->");
assert.equal(firstChild, "<!-- a -->");
assert.strictEqual(
	firstChild.print(),
	'<span class="wpb-comment">&lt;!-- a --&gt;</span>',
);
```

</details>

## querySelector

<details>
	<summary>✅ 展开</summary>

**param**: `string` [选择器](./Selector)  
**returns**: [`Token`](./Token)  
符合选择器的第一个后代节点。这是一个 TypeScript [泛型函数](https://www.typescriptlang.org/docs/handbook/2/generics.html)。

TypeScript 示例：

```typescript
import type {HtmlToken} from "wikiparser-node";
const root = Parser.parse("<p>");
root.querySelector<HtmlToken>("html") satisfies HtmlToken | undefined;
```

JavaScript 示例：

```js
// querySelector
var root = Parser.parse("a<p><i>"),
	[, p] = root.childNodes;
assert.equal(p, "<p>");
assert.strictEqual(root.querySelector("html"), p);
```

</details>

## querySelectorAll

<details>
	<summary>✅ 展开</summary>

**param**: `string` [选择器](./Selector)  
**returns**: [`Token[]`](./Token)  
符合选择器的所有后代节点。这是一个 TypeScript [泛型函数](https://www.typescriptlang.org/docs/handbook/2/generics.html)。

TypeScript 示例：

```typescript
import type {HtmlToken} from "wikiparser-node";
const root = Parser.parse("<p><i>");
root.querySelectorAll<HtmlToken>("html") satisfies HtmlToken[];
```

JavaScript 示例：

```js
// querySelectorAll
var root = Parser.parse("{{{|<p>}}}a<i>"),
	{firstChild: {lastChild: {firstChild}}, lastChild} = root;
assert.equal(firstChild, "<p>");
assert.equal(lastChild, "<i>");
assert.deepStrictEqual(root.querySelectorAll("html"), [
	firstChild,
	lastChild,
]);
```

</details>

## removeAt

<details>
	<summary>✅ 展开</summary>

**param**: `number` 移除位置  
**returns**: [`AstNode`](./AstNode)  
移除子节点。

```js
// removeAt
var root = Parser.parse("[[a]]b");
assert.equal(root.removeAt(1), "b");
assert.equal(root, "[[a]]");
```

</details>

## removeChild

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 子节点  
移除子节点。

```js
// removeChild (main)
var root = Parser.parse("a[[b]]");
assert.equal(root.removeChild(root.firstChild), "a");
assert.equal(root, "[[b]]");
```

</details>

## replaceChildren

<details>
	<summary>展开</summary>

**param**: `AstNode | string` 新的子节点  
批量替换子节点。

```js
// replaceChildren (main)
var root = Parser.parse("a[[b]]");
root.replaceChildren("c", "d");
assert.equal(root, "cd");
```

</details>

## setText

<details>
	<summary>✅ 展开</summary>

**param**: `string` 新文本  
**param**: `number` 文本子节点位置  
**returns**: `string`  
修改文本子节点。

```js
// setText
var root = Parser.parse("[[a]]b");
root.setText("c", -1);
assert.equal(root, "[[a]]c");
```

</details>

## text

<details>
	<summary>✅ 展开</summary>

**returns**: `string`  
可见部分，详见各类型[节点](./Tokens)的文档。

```js
// text
assert.strictEqual(Parser.parse("<!--a-->b{{c|__nocc__}}").text(), "b{{c|}}");
```

</details>
