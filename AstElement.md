<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [length ✅](#length)
	- [children](#children)
	- [firstElementChild](#firstelementchild)
	- [lastElementChild](#lastelementchild)
	- [childElementCount](#childelementcount)
	- [parentElement](#parentelement)
	- [outerText](#outertext)
	- [hidden](#hidden)
	- [clientHeight](#clientheight)
	- [clientWidth](#clientwidth)
	- [images](#images)
	- [links](#links)
	- [embeds](#embeds)
- [Methods](#methods)
	- [text ✅](#text)
	- [closest ✅](#closest)
	- [querySelector ✅](#queryselector)
	- [querySelectorAll ✅](#queryselectorall)
	- [caretPositionFromIndex ✅](#caretpositionfromindex)
	- [elementFromIndex ✅](#elementfromindex)
	- [elementFromPoint ✅](#elementfrompoint)
	- [lint ✅](#lint)
	- [print 🌐](#print)
	- [json 🌐](#json)
	- [removeAt](#removeat)
	- [insertAt](#insertat)
	- [append](#append)
	- [replaceChildren](#replacechildren)
	- [setText](#settext)
	- [normalize](#normalize)
	- [matches](#matches)
	- [getElementByTypes](#getelementbytypes)
	- [getElementById](#getelementbyid)
	- [getElementsByClassName](#getelementsbyclassname)
	- [getElementsByTagName](#getelementsbytagname)
	- [caretPositionFromPoint](#caretpositionfrompoint)
	- [elementsFromIndex](#elementsfromindex)
	- [elementsFromPoint](#elementsfrompoint)
	- [prepend](#prepend)
	- [removeChild](#removechild)
	- [insertBefore](#insertbefore)

</details>

# Other Languages

- [English](./AstElement-%28EN%29)

# 简介

AstElement 是[非纯文本节点](./Token)的父类，仿照 [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) 类设计，属性和方法也和 HTMLElement 类非常相似。这个类继承了 [AstNode](./AstNode) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## length

<details>
	<summary>✅ 展开</summary>

**type**: `number`  
子节点总数。

```js
// length
assert.strictEqual(Parser.parse('[[a]]b').length, 2);
```

```js
// length (main)
var root = Parser.parse('[[a]]b');
root.length = 1;
assert.equal(root, '[[a]]');
```

</details>

## children

<details>
	<summary>展开</summary>

**type**: [`Token[]`](./Token)  
全部非文本子节点，只读。

```js
// children (main)
var root = Parser.parse('[[a]]b'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.deepStrictEqual(root.children, [firstChild]);
```

</details>

## firstElementChild

<details>
	<summary>展开</summary>

**type**: [`Token`](./Token)  
首位非文本子节点，只读。

```js
// firstElementChild (main)
var root = Parser.parse('b[[a]]'),
	{lastChild} = root;
assert.equal(lastChild, '[[a]]');
assert.strictEqual(root.firstElementChild, lastChild);
```

</details>

## lastElementChild

<details>
	<summary>展开</summary>

**type**: [`Token`](./Token)  
末位非文本子节点，只读。

```js
// lastElementChild (main)
var root = Parser.parse('[[a]]b'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(root.lastElementChild, firstChild);
```

</details>

## childElementCount

<details>
	<summary>展开</summary>

**type**: `number`  
非文本子节点总数，只读。

```js
// childElementCount (main)
assert.strictEqual(Parser.parse('[[a]]b').childElementCount, 1);
```

</details>

## parentElement

<details>
	<summary>展开</summary>

**type**: [`Token`](./Token)  
父节点，即 [`parentNode`](./AstNode#parentnode) 属性的别名，只读。

```js
// parentElement (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(firstChild.parentElement, root);
assert.strictEqual(root.parentElement, undefined);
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
	Parser.parse('<!--a-->b{{c|__nocc__}}').outerText,
	'b{{c|}}',
);
```

</details>

## hidden

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否不可见，只读。

```js
// hidden (main)
var {firstChild, lastChild} = Parser.parse('<!--a-->__nocc__');
assert.equal(firstChild, '<!--a-->');
assert.equal(lastChild, '__nocc__');
assert.ok(firstChild.hidden);
assert.ok(lastChild.hidden);
```

</details>

## clientHeight

<details>
	<summary>展开</summary>

**type**: `number`  
内部高度，仅当内部文本 `innerText` 属性有定义时存在，只读。

```js
// clientHeight (main)
var root = Parser.parse('<pre>a\nb</pre>'),
	{firstChild} = root;
assert.equal(firstChild, '<pre>a\nb</pre>');
assert.strictEqual(firstChild.innerText, 'a\nb');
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
var root = Parser.parse('<pre>ab\nc</pre>'),
	{firstChild} = root;
assert.equal(firstChild, '<pre>ab\nc</pre>');
assert.strictEqual(firstChild.innerText, 'ab\nc');
assert.strictEqual(firstChild.clientWidth, 1);
assert.strictEqual(root.clientWidth, undefined);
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

## text

<details>
	<summary>✅ 展开</summary>

**returns**: `string`  
可见部分，详见各类型[节点](./Tokens)的文档。

```js
// text
assert.strictEqual(Parser.parse('<!--a-->b{{c|__nocc__}}').text(), 'b{{c|}}');
```

</details>

## closest

<details>
	<summary>✅ 展开</summary>

**param**: `string` [选择器](./Selector)  
最近的祖先节点。

```js
// closest
var root = Parser.parse('[[a]]'),
	{firstChild: link} = root,
	{firstChild} = link;
assert.equal(link, '[[a]]');
assert.strictEqual(firstChild.closest('root'), root);
assert.strictEqual(firstChild.closest('root, link'), link);
```

```js
// closest (main)
var root = Parser.parse('[[a]]'),
	{firstChild: link} = root,
	{firstChild} = link;
assert.equal(link, '[[a]]');
assert.strictEqual(firstChild.closest('link#A'), link);
assert.strictEqual(firstChild.closest('root, link#B'), root);
```

</details>

## querySelector

<details>
	<summary>✅ 展开</summary>

**param**: `string` [选择器](./Selector)  
**returns**: [`Token`](./Token)  
符合选择器的第一个后代节点。

```js
// querySelector
var root = Parser.parse('<p><i>'),
	{firstChild} = root;
assert.equal(firstChild, '<p>');
assert.strictEqual(root.querySelector('html'), firstChild);
```

</details>

## querySelectorAll

<details>
	<summary>✅ 展开</summary>

**param**: `string` [选择器](./Selector)  
**returns**: [`Token[]`](./Token)  
符合选择器的所有后代节点。

```js
// querySelectorAll
var root = Parser.parse('<p><i>'),
	{firstChild, lastChild} = root;
assert.equal(firstChild, '<p>');
assert.equal(lastChild, '<i>');
assert.deepStrictEqual(root.querySelectorAll('html'), [
	firstChild,
	lastChild,
]);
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
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.deepStrictEqual(root.caretPositionFromIndex(1), {
	offsetNode: firstChild,
	offset: 1,
});
```

</details>

## elementFromIndex

<details>
	<summary>✅ 展开</summary>

**param**: `number` 字符位置  
**returns**: `Token`  
找到给定位置所在的最外层节点。

```js
// elementFromIndex
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(root.elementFromIndex(1), firstChild);
```

</details>

## elementFromPoint

<details>
	<summary>✅ 展开</summary>

**param**: `number` 字符所在列  
**param**: `number` 字符所在行  
**returns**: `Token`  
找到给定位置所在的最外层节点。

```js
// elementFromPoint
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(root.elementFromPoint(1, 0), firstChild);
```

</details>

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[] & {output?: string}`](./types#linterror)  
报告潜在语法错误，详见各类型[节点](./Tokens)的文档。

</details>

## print

<details>
	<summary>🌐 展开</summary>

**returns**: `string`  
以HTML格式输出，详见各类型[节点](./Tokens)的文档。

</details>

## json

<details>
	<summary>🌐 展开</summary>

**param**: `string` 文件名  
将语法树保存为 JSON。保存的 JSON 文件都在 WikiParser-Node 的 `printed/` 路径下。

```js
// json
assert.deepStrictEqual(Parser.parse('<!-- a -->').json(), {
	range: [0, 10],
	type: 'root',
	childNodes: [
		{
			range: [0, 10],
			type: 'comment',
			closed: true,
			childNodes: [
				{
					range: [4, 7],
					data: ' a ',
				},
			],
		},
	],
});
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
var root = Parser.parse('[[a]]b');
root.removeAt(1);
assert.equal(root, '[[a]]');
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
var root = Parser.parse('a');
root.insertAt('b', 0);
assert.equal(root, 'ba');
```

</details>

## append

<details>
	<summary>✅ 展开</summary>

**param**: `AstNode | string` 插入节点  
在末尾批量插入子节点。

```js
// append
var root = Parser.parse('a');
root.append('b', 'c');
assert.equal(root, 'abc');
```

</details>

## replaceChildren

<details>
	<summary>✅ 展开</summary>

**param**: `AstNode | string` 新的子节点  
批量替换子节点。

```js
// replaceChildren (main)
var root = Parser.parse('a[[b]]');
root.replaceChildren('c', 'd');
assert.equal(root, 'cd');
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
var root = Parser.parse('[[a]]b');
root.setText('c', -1);
assert.equal(root, '[[a]]c');
```

</details>

## normalize

<details>
	<summary>展开</summary>

合并相邻的文本子节点。

```js
// normalize
var root = Parser.parse('[[a]]');
root.append('');
assert.strictEqual(root.length, 2);
root.normalize();
assert.strictEqual(root.length, 1);
```

```js
// normalize (main)
var root = Parser.parse('a');
root.prepend('b');
assert.strictEqual(root.length, 2);
root.normalize();
assert.strictEqual(root.length, 1);
```

</details>

## matches

<details>
	<summary>展开</summary>

**param**: `string` 选择器  
**returns**: `boolean`  
检查是否符合[选择器](./Selector)。

```js
// matches (main)
var {firstChild} = Parser.parse('<br/>');
assert.ok(firstChild.matches('root > :is(#br[selfClosing])'));
```

</details>

## getElementByTypes

<details>
	<summary>展开</summary>

**param**: `string` 以`,`分隔的[节点类型](./Tokens)  
**returns**: [`Token`](./Token)  
类型选择器。

```js
// getElementByTypes (main)
var root = Parser.parse('[[a]]<i>'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(root.getElementByTypes('html, link'), firstChild);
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
var root = Parser.parse('<p id=a>'),
	{firstChild} = root;
assert.equal(firstChild, '<p id=a>');
assert.strictEqual(root.getElementById('a'), firstChild);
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
assert.deepStrictEqual(root.getElementsByClassName('a'), [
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
标签名选择器。  

```js
// getElementsByTagName (main)
var root = Parser.parse('<i></i>'),
	{firstChild, lastChild} = root;
assert.equal(firstChild, '<i>');
assert.equal(lastChild, '</i>');
assert.deepStrictEqual(root.getElementsByTagName('i'), [
	firstChild,
	lastChild,
]);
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

## elementsFromIndex

<details>
	<summary>展开</summary>

**param**: `number` 字符位置  
**returns**: `Token[]`  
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
**returns**: `Token[]`  
找到给定位置所在的所有节点。

```js
// elementsFromPoint (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.deepStrictEqual(root.elementsFromPoint(1, 0), [root, firstChild]);
```

</details>

## prepend

<details>
	<summary>展开</summary>

**param**: `AstNode | string` 插入节点  
在开头批量插入子节点。

```js
// prepend (main)
var root = Parser.parse('a');
root.prepend('b', 'c');
assert.equal(root, 'bca');
```

</details>

## removeChild

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 子节点  
移除子节点。

```js
// removeChild (main)
var root = Parser.parse('a[[b]]');
root.removeChild(root.firstChild);
assert.equal(root, '[[b]]');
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
var root = Parser.parse('a');
root.insertBefore('b', root.firstChild);
assert.equal(root, 'ba');
```

</details>
