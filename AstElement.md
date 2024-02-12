<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [length](#length)
	- [children](#children)
	- [firstElementChild](#firstelementchild)
	- [lastElementChild](#lastelementchild)
	- [childElementCount](#childelementcount)
	- [parentElement](#parentelement)
	- [outerText](#outertext)
	- [hidden](#hidden)
	- [nextVisibleSibling](#nextvisiblesibling)
	- [previousVisibleSibling](#previousvisiblesibling)
	- [clientHeight](#clientheight)
	- [clientWidth](#clientwidth)
- [Methods](#methods)
	- [text](#text)
	- [normalize](#normalize)
	- [removeAt](#removeat)
	- [insertAt](#insertat)
	- [closest](#closest)
	- [append](#append)
	- [replaceChildren](#replacechildren)
	- [setText](#settext)
	- [lint](#lint)
	- [print](#print)
	- [json](#json)
	- [destroy](#destroy)
	- [matches](#matches)
	- [querySelector](#queryselector)
	- [getElementByTypes](#getelementbytypes)
	- [getElementById](#getelementbyid)
	- [querySelectorAll](#queryselectorall)
	- [getElementsByClassName](#getelementsbyclassname)
	- [getElementsByTagName](#getelementsbytagname)
	- [getLine](#getline)
	- [prepend](#prepend)
	- [removeChild](#removechild)
	- [insertBefore](#insertbefore)
	- [echo](#echo)

</details>

# Other Languages

- [English](./AstElement-%28EN%29)

# 简介

AstElement 是[非纯文本节点](./Token)的基类，仿照 [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) 类设计，属性和方法也和 HTMLElement 类非常相似。AstElement 继承了 [AstNode](./AstNode) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## length

<details>
	<summary>✅ 展开</summary>

**type**: `number`  
子节点总数，只读。

```js
// length
assert.strictEqual(Parser.parse('[[a]]b').length, 2);
```

</details>

## children

<details>
	<summary>展开</summary>

**type**: [`Token[]`](./Token)  
全部非文本子节点，只读。

```js
// children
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
// firstElementChild
var root = Parser.parse('[[a]]b'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(root.firstElementChild, firstChild);
```

</details>

## lastElementChild

<details>
	<summary>展开</summary>

**type**: [`Token`](./Token)  
末位非文本子节点，只读。

```js
// lastElementChild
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
// childElementCount
assert.strictEqual(Parser.parse('[[a]]b').childElementCount, 1);
```

</details>

## parentElement

<details>
	<summary>展开</summary>

**type**: [`Token`](./Token)  
父节点，即 [`parentNode`](./AstNode#parentnode) 属性的别名，只读。
</details>

## outerText

<details>
	<summary>展开</summary>

**type**: `string`  
等效 [text](#text) 方法的返回值，只读。
</details>

## hidden

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否不可见，只读。

```js
// hidden
var {firstChild} = Parser.parse('<!--a-->');
assert.equal(firstChild, '<!--a-->');
assert(firstChild.hidden);
```

</details>

## nextVisibleSibling

<details>
	<summary>展开</summary>

**type**: [`AstNode`](./AstNode)  
后一个可见的兄弟节点，只读。

```js
// nextVisibleSibling
var {firstChild, lastChild} = Parser.parse('[[a]]<!--b-->c');
assert.equal(firstChild, '[[a]]');
assert.equal(lastChild, 'c');
assert.strictEqual(firstChild.nextVisibleSibling, lastChild);
```

</details>

## previousVisibleSibling

<details>
	<summary>展开</summary>

**type**: [`AstNode`](./AstNode)  
前一个可见的兄弟节点，只读。

```js
// previousVisibleSibling
var {firstChild, lastChild} = Parser.parse('a<!--b-->{{c}}');
assert.equal(firstChild, 'a');
assert.equal(lastChild, '{{c}}');
assert.strictEqual(lastChild.previousVisibleSibling, firstChild);
```

</details>

## clientHeight

<details>
	<summary>展开</summary>

**type**: `number`  
内部高度，仅当内部文本 `innerText` 属性有定义时存在，只读。

```js
// clientHeight
var {firstChild} = Parser.parse('<pre>a\nb</pre>');
assert.equal(firstChild, '<pre>a\nb</pre>');
assert.strictEqual(firstChild.clientHeight, 2);
```

</details>

## clientWidth

<details>
	<summary>展开</summary>

**type**: `number`  
内部宽度，仅当内部文本 `innerText` 属性有定义时存在，只读。

```js
// clientWidth
var {firstChild} = Parser.parse('<pre>ab</pre>');
assert.equal(firstChild, '<pre>ab</pre>');
assert.strictEqual(firstChild.clientWidth, 2);
```

</details>

# Methods

## text

<details>
	<summary>✅ 展开</summary>

**returns**: `string`  
可见部分。

```js
// text
assert.strictEqual(Parser.parse('<!--a-->b').text(), 'b');
```

</details>

## normalize

<details>
	<summary>✅ 展开</summary>

合并相邻的文本子节点。

```js
// normalize
var root = Parser.parse('a');
root.append('b');
assert.strictEqual(root.length, 2);
root.normalize();
assert.strictEqual(root.length, 1);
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
root.removeAt(0);
assert.equal(root, 'b');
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

## closest

<details>
	<summary>✅ 展开</summary>

**param**: `string` 选择器  
最近的祖先节点。

```js
// closest
var root = Parser.parse('[[a]]'),
	{firstChild: link} = root,
	{firstChild} = link;
assert.equal(link, '[[a]]');
assert.equal(firstChild, 'a');
assert.strictEqual(firstChild.closest('root'), root);
assert.strictEqual(firstChild.closest('link'), link);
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
root.append('b','c');
assert.equal(root, 'abc');
```

</details>

## replaceChildren

<details>
	<summary>✅ 展开</summary>

**param**: `AstNode | string` 新的子节点  
批量替换子节点。

```js
// replaceChildren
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
root.setText('c', 1);
assert.equal(root, '[[a]]c');
```

</details>

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误，详见各类型[节点](./Tokens)的文档。
</details>

## print

<details>
	<summary>🌐 展开</summary>

**returns**: `string`  
以HTML格式输出。

```js
// print
assert.strictEqual(
	Parser.parse('[[a]]').print(),
	'<span class="wpb-root">'
		+ '<span class="wpb-link">'
			+ '[[<span class="wpb-link-target">a</span>]]'
		+ '</span>'
	+ '</span>',
);
```

</details>

## json

<details>
	<summary>🌐 展开</summary>

**param**: `string` 文件名  
将语法树保存为 JSON。保存的 JSON 文件都在 WikiParser-Node 的 printed/ 路径下。

```js
// json
assert.deepStrictEqual(Parser.parse('==a==').json(), {
	range: [0, 5],
	childNodes: [
		{
			range: [0, 5],
			childNodes: [
				{
					range: [2, 3],
					childNodes: [
						{
							range: [2, 3],
							data: 'a',
						},
					],
					type: 'heading-title',
				},
				{
					range: [5, 5],
					childNodes: [
						{
							range: [5, 5],
							data: '',
						},
					],
					type: 'heading-trail',
				},
			],
			type: 'heading',
			level: 2,
		},
	],
	type: 'root',
});
assert.deepStrictEqual(Parser.parse('{{{b|B}}}').json(), {
	range: [0, 9],
	childNodes: [
		{
			range: [0, 9],
			childNodes: [
				{
					range: [3, 4],
					childNodes: [
						{
							range: [3, 4],
							data: 'b',
						},
					],
					type: 'arg-name',
				},
				{
					range: [5, 6],
					childNodes: [
						{
							range: [5, 6],
							data: 'B',
						},
					],
					type: 'arg-default',
				},
			],
			name: 'b',
			type: 'arg',
			default: 'B',
		},
	],
	type: 'root',
});
assert.deepStrictEqual(Parser.parse('<br/>').json(), {
	range: [0, 5],
	childNodes: [
		{
			range: [0, 5],
			childNodes: [
				{
					range: [3, 3],
					childNodes: [],
					name: 'br',
					type: 'html-attrs',
				},
			],
			name: 'br',
			type: 'html',
			closing: false,
			selfClosing: true,
		},
	],
	type: 'root',
});
assert.deepStrictEqual(Parser.parse('<!--c').json(), {
	range: [0, 5],
	childNodes: [
		{
			range: [0, 5],
			childNodes: [
				{
					range: [4, 5],
					data: 'c',
				},
			],
			type: 'comment',
			closed: false,
		},
	],
	type: 'root',
});
assert.deepStrictEqual(Parser.parse('{{lc:d}}').json(), {
	range: [0, 8],
	childNodes: [
		{
			range: [0, 8],
			childNodes: [
				{
					range: [2, 4],
					childNodes: [
						{
							range: [2, 4],
							data: 'lc',
						},
					],
					type: 'magic-word-name',
				},
				{
					range: [5, 6],
					childNodes: [
						{
							range: [5, 5],
							childNodes: [],
							type: 'parameter-key',
						},
						{
							range: [5, 6],
							childNodes: [
								{
									range: [5, 6],
									data: 'd',
								},
							],
							type: 'parameter-value',
						},
					],
					name: '1',
					type: 'parameter',
					anon: true,
				},
			],
			name: 'lc',
			type: 'magic-word',
		},
	],
	type: 'root',
});
assert.deepStrictEqual(Parser.parse('{|\n!e').json(), {
	range: [0, 5],
	childNodes: [
		{
			range: [0, 5],
			childNodes: [
				{
					range: [0, 2],
					childNodes: [
						{
							range: [0, 2],
							data: '{|',
						},
					],
					type: 'table-syntax',
				},
				{
					range: [2, 2],
					childNodes: [],
					name: 'table',
					type: 'table-attrs',
				},
				{
					range: [2, 5],
					childNodes: [
						{
							range: [2, 4],
							childNodes: [
								{
									range: [2, 4],
									data: '\n!',
								},
							],
							type: 'table-syntax',
						},
						{
							range: [4, 4],
							childNodes: [],
							name: 'td',
							type: 'table-attrs',
						},
						{
							range: [4, 5],
							childNodes: [
								{
									range: [4, 5],
									data: 'e',
								},
							],
							type: 'td-inner',
						},
					],
					type: 'td',
					subtype: 'th',
				},
			],
			type: 'table',
			closed: false,
		},
	],
	type: 'root',
});
```

</details>

## destroy

<details>
	<summary>展开</summary>

销毁节点。会连锁销毁所有祖先节点，所以使用前请先使用 [`remove`](./AstNode#remove) 方法从父节点上剥离。
</details>

## matches

<details>
	<summary>展开</summary>

**param**: `string` 选择器  
**returns**: `boolean`  
检查是否符合[选择器](./Selector)。

```js
// matches
var {firstChild} = Parser.parse('<br/>');
assert(firstChild.matches('root > :is(#br[selfClosing])'));
```

</details>

## querySelector

<details>
	<summary>展开</summary>

**param**: `string` 选择器  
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

## getElementByTypes

<details>
	<summary>展开</summary>

**param**: `string` 以`,`分隔的[节点类型](./Tokens)  
**returns**: [`Token`](./Token)  
类型选择器。

```js
// getElementByTypes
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
// getElementById
var root = Parser.parse('<p id=a>'),
	{firstChild} = root;
assert.equal(firstChild, '<p id=a>');
assert.strictEqual(root.getElementById('a'), firstChild);
```

</details>

## querySelectorAll

<details>
	<summary>展开</summary>

**param**: `string` 选择器  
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

## getElementsByClassName

<details>
	<summary>展开</summary>

**param**: `string` 类名之一  
**returns**: [`Token[]`](./Token)  
类选择器。

```js
// getElementsByClassName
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
// getElementsByTagName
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

## getLine

<details>
	<summary>展开</summary>

**param**: `number` 行号  
**returns**: `string`  
获取某一行的源文本。

```js
// getLine
assert.strictEqual(Parser.parse('a\nb').getLine(1), 'b');
```

</details>

## prepend

<details>
	<summary>展开</summary>

**param**: `AstNode | string` 插入节点  
在开头批量插入子节点。

```js
// prepend
var root = Parser.parse('a');
root.prepend('b','c');
assert.equal(root, 'bca');
```

</details>

## removeChild

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 子节点  
移除子节点。

```js
// removeChild
var root = Parser.parse('a');
root.removeChild(root.firstChild);
assert.equal(root, '');
```

</details>

## insertBefore

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 插入节点  
**param**: [`AstNode`](./AstNode) 指定位置处的子节点  
在指定位置前插入子节点。

```js
// insertBefore
var root = Parser.parse('a');
root.insertBefore('b', root.firstChild);
assert.equal(root, 'ba');
```

</details>

## echo

<details>
	<summary>展开</summary>

在命令行界面上以 XML 格式彩色打印语法树。

```js
// echo
var root = Parser.parse('[[a]]');
root.echo(); // 请自行运行 Node.js 测试效果
```

</details>
