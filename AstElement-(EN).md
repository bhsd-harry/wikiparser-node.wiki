<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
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

- [简体中文](./AstElement)

# Introduction

AstElement is the base class for [non-text nodes](./Token-%28EN%29). It is modeled after the [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) class, and has properties and methods very similar to the HTMLElement class. AstElement inherits all the properties and methods of the [AstNode](./AstNode-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.

# Properties

## length

<details>
	<summary>✅ Expand</summary>

**type**: `number`  
Total number of child nodes, read-only.

```js
// length
assert.strictEqual(Parser.parse('[[a]]b').length, 2);
```

</details>

## children

<details>
	<summary>Expand</summary>

**type**: [`Token[]`](./Token-%28EN%29)  
Total number of non-text child nodes, read-only.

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
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
First non-text child node, read-only.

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
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
Last non-text child node, read-only.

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
	<summary>Expand</summary>

**type**: `number`  
Total number of non-text child nodes, read-only.

```js
// childElementCount
assert.strictEqual(Parser.parse('[[a]]b').childElementCount, 1);
```

</details>

## parentElement

<details>
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
Parent node, alias of the [`parentNode`](./AstNode-%28EN%29#parentnode) property, read-only.
</details>

## outerText

<details>
	<summary>Expand</summary>

**type**: `string`  
Equivalent to the [`text`](#text) method, read-only.
</details>

## hidden

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether the node is invisible, read-only.

```js
// hidden
var {firstChild} = Parser.parse('<!--a-->');
assert.equal(firstChild, '<!--a-->');
assert(firstChild.hidden);
```

</details>

## nextVisibleSibling

<details>
	<summary>Expand</summary>

**type**: [`AstNode`](./AstNode-%28EN%29)  
Next visible sibling node, read-only.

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
	<summary>Expand</summary>

**type**: [`AstNode`](./AstNode-%28EN%29)  
Previous visible sibling node, read-only.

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
	<summary>Expand</summary>

**type**: `number`  
Inner height, only exists when the `innerText` property is defined, read-only.

```js
// clientHeight
var {firstChild} = Parser.parse('<pre>a\nb</pre>');
assert.equal(firstChild, '<pre>a\nb</pre>');
assert.strictEqual(firstChild.clientHeight, 2);
```

</details>

## clientWidth

<details>
	<summary>Expand</summary>

**type**: `number`  
Inner width, only exists when the `innerText` property is defined, read-only.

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
	<summary>✅ Expand</summary>

**returns**: `string`  
Visible text.

```js
// text
assert.strictEqual(Parser.parse('<!--a-->b').text(), 'b');
```

</details>

## normalize

<details>
	<summary>✅ Expand</summary>

Merge adjacent text child nodes.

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
	<summary>✅ Expand</summary>

**param**: `number` Position of the child node to be removed  
**returns**: [`AstNode`](./AstNode-%28EN%29)  
Remove a child node at the specified position.

```js
// removeAt
var root = Parser.parse('[[a]]b');
root.removeAt(0);
assert.equal(root, 'b');
```

</details>

## insertAt

<details>
	<summary>✅ Expand</summary>

**param**: `AstNode | string` Child node to be inserted  
**param**: `number` Position of the child node to be inserted  
**returns**: [`AstNode`](./AstNode-%28EN%29)  
Insert a child node at the specified position.

```js
// insertAt
var root = Parser.parse('a');
root.insertAt('b', 0);
assert.equal(root, 'ba');
```

</details>

## closest

<details>
	<summary>✅ Expand</summary>

**param**: `string` Selector  
Closest ancestor node.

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
	<summary>✅ Expand</summary>

**param**: `AstNode | string` Child node to be inserted  
Batch insert child nodes at the end.

```js
// append
var root = Parser.parse('a');
root.append('b','c');
assert.equal(root, 'abc');
```

</details>

## replaceChildren

<details>
	<summary>✅ Expand</summary>

**param**: `AstNode | string` New child nodes  
Replace all child nodes.

```js
// replaceChildren
var root = Parser.parse('a[[b]]');
root.replaceChildren('c', 'd');
assert.equal(root, 'cd');
```

</details>

## setText

<details>
	<summary>✅ Expand</summary>

**param**: `string` New text  
**param**: `number` Position of the text child node to be modified  
**returns**: `string`  
Modify the text child node.

```js
// setText
var root = Parser.parse('[[a]]b');
root.setText('c', 1);
assert.equal(root, '[[a]]c');
```

</details>

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors, see the documentation for each type of [nodes](./Tokens-%28EN%29) for details.
</details>

## print

<details>
	<summary>🌐 Expand</summary>

**returns**: `string`  
Output in HTML format.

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
	<summary>🌐 Expand</summary>

**param**: `string` file name  
Save the syntax tree as JSON. The saved JSON files are in the printed/ path of wikiparser-node.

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
	<summary>Expand</summary>

Destroy the node. Will destroy all ancestor nodes in a chain, so please use the [`remove`](./AstNode-%28EN%29#remove) method to detach from the parent node before using it.
</details>

## matches

<details>
	<summary>Expand</summary>

**param**: `string` Selector  
**returns**: `boolean`  
Check if it matches the [selector](./Selector-%28EN%29).

```js
// matches
var {firstChild} = Parser.parse('<br/>');
assert(firstChild.matches('root > :is(#br[selfClosing])'));
```

</details>

## querySelector

<details>
	<summary>Expand</summary>

**param**: `string` Selector  
**returns**: [`Token`](./Token-%28EN%29)  
First descendant node that matches the selector.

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
	<summary>Expand</summary>

**param**: `string` [Token types](./Tokens-%28EN%29) delimited by `,`  
**returns**: [`Token`](./Token-%28EN%29)  
Select by token type.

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
	<summary>Expand</summary>

**param**: `string` id  
**returns**: [`Token`](./Token-%28EN%29)  
Select by `id`.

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
	<summary>Expand</summary>

**param**: `string` Selector  
**returns**: [`Token[]`](./Token-%28EN%29)  
All descendant nodes that match the selector.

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
	<summary>Expand</summary>

**param**: `string` Class name  
**returns**: [`Token[]`](./Token-%28EN%29)  
Select by class name.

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
	<summary>Expand</summary>

**param**: `string` Tag name  
**returns**: [`Token[]`](./Token-%28EN%29)  
Select by tag name.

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
	<summary>Expand</summary>

**param**: `number` Line number  
**returns**: `string`  
Extract the source text of a line.

```js
// getLine
assert.strictEqual(Parser.parse('a\nb').getLine(1), 'b');
```

</details>

## prepend

<details>
	<summary>Expand</summary>

**param**: `AstNode | string` Child nodes to be inserted  
Batch insert child nodes at the beginning.

```js
// prepend
var root = Parser.parse('a');
root.prepend('b','c');
assert.equal(root, 'bca');
```

</details>

## removeChild

<details>
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Child node to be removed  
Remove a child node.

```js
// removeChild
var root = Parser.parse('a');
root.removeChild(root.firstChild);
assert.equal(root, '');
```

</details>

## insertBefore

<details>
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Child node to be inserted  
**param**: [`AstNode`](./AstNode-%28EN%29) Reference node  
Insert a child node before the specified position.

```js
// insertBefore
var root = Parser.parse('a');
root.insertBefore('b', root.firstChild);
assert.equal(root, 'ba');
```

</details>

## echo

<details>
	<summary>Expand</summary>

Print the syntax tree in XML format on the command line.

```js
// echo
var root = Parser.parse('[[a]]');
root.echo(); // Please run in a Node.js shell to see the output
```

</details>
