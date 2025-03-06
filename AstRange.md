<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [startContainer](#startcontainer)
	- [startOffset](#startoffset)
	- [startIndex](#startindex)
	- [startPos](#startpos)
	- [endContainer](#endcontainer)
	- [endOffset](#endoffset)
	- [endIndex](#endindex)
	- [endPos](#endpos)
	- [collapsed](#collapsed)
	- [commonAncestorContainer](#commonancestorcontainer)
- [Methods](#methods)
	- [setStart](#setstart)
	- [setEnd](#setend)
	- [setStartAfter](#setstartafter)
	- [setEndAfter](#setendafter)
	- [setStartBefore](#setstartbefore)
	- [setEndBefore](#setendbefore)
	- [selectNodeContents](#selectnodecontents)
	- [selectNode](#selectnode)
	- [collapse](#collapse)
	- [comparePoint](#comparepoint)
	- [isPointInRange](#ispointinrange)
	- [cloneRange](#clonerange)
	- [detach](#detach)
	- [deleteContents](#deletecontents)
	- [getBoundingClientRect](#getboundingclientrect)
	- [insertNode](#insertnode)
	- [extractContents](#extractcontents)
	- [cloneContents](#clonecontents)

</details>

# Other Languages

- [English](./AstRange-%28EN%29)

# 简介

仿照 [Range](https://developer.mozilla.org/en-US/docs/Web/API/Range) 类设计，属性和方法也和 Range 类非常相似。主要的区别在于 AstRange 的起点和终点间必须为同一节点的连续子节点。

以下所有属性和方法在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中均不可用。

# Properties

## startContainer

<details>
	<summary>展开</summary>

**type**: [`AstNode`](./AstNode)  
起点容器，只读。

```js
// startContainer (main)
var root = Parser.parse('[[a]]bc'),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, 'bc');
range.setStart(root, 1);
assert.strictEqual(range.startContainer, root);
range.setStart(lastChild, 0);
assert.strictEqual(range.startContainer, lastChild);
```

</details>

## startOffset

<details>
	<summary>展开</summary>

**type**: `number`  
起点位置，只读。

```js
// startOffset (main)
var root = Parser.parse('[[a]]bc'),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, 'bc');
range.setStart(root, 1);
assert.strictEqual(range.startOffset, 1);
range.setStart(lastChild, 1);
assert.strictEqual(range.startOffset, 1);
```

</details>

## startIndex

<details>
	<summary>展开</summary>

**type**: `number`  
起点绝对位置，只读。

```js
// startIndex (main)
var root = Parser.parse('[[a]]bc'),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, 'bc');
range.setStart(root, 1);
assert.strictEqual(range.startIndex, 5);
range.setStart(lastChild, 1);
assert.strictEqual(range.startIndex, 6);
```

</details>

## startPos

<details>
	<summary>展开</summary>

**type**: `{top: number, left: number}`  
起点行列位置，只读。

```js
// startPos (main)
var root = Parser.parse('[[a]]\nb'),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, '\nb');
range.setStart(root, 1);
assert.deepStrictEqual(range.startPos, {top: 0, left: 5});
range.setStart(lastChild, 1);
assert.deepStrictEqual(range.startPos, {top: 1, left: 0});
```

</details>

## endContainer

<details>
	<summary>展开</summary>

**type**: [`AstNode`](./AstNode)  
终点容器，只读。

```js
// endContainer (main)
var root = Parser.parse('[[a]]bc'),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, 'bc');
range.setEnd(root, 1);
assert.strictEqual(range.endContainer, root);
range.setEnd(lastChild, 0);
assert.strictEqual(range.endContainer, lastChild);
```

</details>

## endOffset

<details>
	<summary>展开</summary>

**type**: `number`  
终点位置，只读。

```js
// endOffset (main)
var root = Parser.parse('[[a]]bc'),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, 'bc');
range.setEnd(root, 1);
assert.strictEqual(range.endOffset, 1);
range.setEnd(lastChild, 1);
assert.strictEqual(range.endOffset, 1);
```

</details>

## endIndex

<details>
	<summary>展开</summary>

**type**: `number`  
终点绝对位置，只读。

```js
// endIndex (main)
var root = Parser.parse('[[a]]bc'),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, 'bc');
range.setEnd(root, 1);
assert.strictEqual(range.endIndex, 5);
range.setEnd(lastChild, 1);
assert.strictEqual(range.endIndex, 6);
```

</details>

## endPos

<details>
	<summary>展开</summary>

**type**: `{top: number, left: number}`  
终点行列位置，只读。

```js
// endPos (main)
var root = Parser.parse('[[a]]\nb'),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, '\nb');
range.setEnd(root, 1);
assert.deepStrictEqual(range.endPos, {top: 0, left: 5});
range.setEnd(lastChild, 1);
assert.deepStrictEqual(range.endPos, {top: 1, left: 0});
```

</details>

## collapsed

<details>
	<summary>展开</summary>

**type**: `boolean`  
起始和终止位置是否重合，只读。

```js
// collapsed (main)
var root = Parser.parse('[[a]]b'),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, 'b');
range.setStart(root, 1);
range.setEnd(root, 1);
assert.ok(range.collapsed);
range.setEnd(lastChild, 0);
assert.ok(!range.collapsed);
```

</details>

## commonAncestorContainer

<details>
	<summary>展开</summary>

**type**: [`AstNode`](./AstNode)  
最近的公共祖先，只读。

```js
// commonAncestorContainer (main)
var root = Parser.parse('[[a]]b'),
	{firstChild, lastChild} = root,
	range = root.createRange();
assert.equal(firstChild, '[[a]]');
range.setStart(lastChild, 0);
range.setEnd(lastChild, 1);
assert.strictEqual(range.commonAncestorContainer, lastChild);
range.setStart(root, 0);
assert.strictEqual(range.commonAncestorContainer, root);
```

</details>

# Methods

## setStart

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 起点容器  
**param**: `number` 起点位置  
设置起点。

</details>

## setEnd

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 终点容器  
**param**: `number` 终点位置  
设置终点。

</details>

## setStartAfter

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 节点  
在节点后设置起点。

```js
// setStartAfter (main)
var root = Parser.parse('a'),
	{firstChild} = root,
	range = root.createRange();
range.setStartAfter(firstChild);
assert.strictEqual(range.startContainer, root);
assert.strictEqual(range.startOffset, 1);
```

</details>

## setEndAfter

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 节点  
在节点后设置终点。

```js
// setEndAfter (main)
var root = Parser.parse('a'),
	{firstChild} = root,
	range = root.createRange();
range.setEndAfter(firstChild);
assert.strictEqual(range.endContainer, root);
assert.strictEqual(range.endOffset, 1);
```

</details>

## setStartBefore

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 节点  
在节点前设置起点。

```js
// setStartBefore (main)
var root = Parser.parse('a'),
	{firstChild} = root,
	range = root.createRange();
range.setStartBefore(firstChild);
assert.strictEqual(range.startContainer, root);
assert.strictEqual(range.startOffset, 0);
```

</details>

## setEndBefore

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 节点  
在节点前设置终点。

```js
// setEndBefore (main)
var root = Parser.parse('a'),
	{firstChild} = root,
	range = root.createRange();
range.setEndBefore(firstChild);
assert.strictEqual(range.endContainer, root);
assert.strictEqual(range.endOffset, 0);
```

</details>

## selectNodeContents

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 节点  
设置 Range 包含整个节点的内容。

```js
// selectNodeContents (main)
var root = Parser.parse('[[a]]b'),
	range = root.createRange();
range.selectNodeContents(root);
assert.strictEqual(range.startContainer, root);
assert.strictEqual(range.startOffset, 0);
assert.strictEqual(range.endContainer, root);
assert.strictEqual(range.endOffset, 2);
```

</details>

## selectNode

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 节点  
设置 Range 包含整个节点。

```js
// selectNode (main)
var root = Parser.parse('[[a]]b'),
	{firstChild} = root,
	range = root.createRange();
assert.equal(firstChild, '[[a]]');
range.selectNode(firstChild);
assert.strictEqual(range.startContainer, root);
assert.strictEqual(range.startOffset, 0);
assert.strictEqual(range.endContainer, root);
assert.strictEqual(range.endOffset, 1);
```

</details>

## collapse

<details>
	<summary>展开</summary>

**param**: `boolean` 重合至起始位置，默认行为是重合至终止位置  
使起始和终止位置重合。

```js
// collapse (main)
var root = Parser.parse('a'),
	range = root.createRange();
range.setEnd(root, 1);
range.collapse();
assert.strictEqual(range.startContainer, root);
assert.strictEqual(range.startOffset, 1);
range.setStart(root, 0);
range.collapse(true);
assert.strictEqual(range.endContainer, root);
assert.strictEqual(range.endOffset, 0);
```

</details>

## comparePoint

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 端点容器  
**param**: `number` 端点位置  
**returns**: `-1 | 0 | 1`  
比较端点和 Range 的位置。

```js
// comparePoint (main)
var root = Parser.parse('abcd'),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 3);
assert.equal(range, 'bc');
assert.strictEqual(range.comparePoint(firstChild, 0), -1);
assert.strictEqual(range.comparePoint(firstChild, 2), 0);
assert.strictEqual(range.comparePoint(firstChild, 4), 1);
range.selectNodeContents(firstChild);
assert.strictEqual(range.comparePoint(root, 0), -1);
assert.strictEqual(range.comparePoint(root, 1), 1);
```

</details>

## isPointInRange

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 端点容器  
**param**: `number` 端点位置  
**returns**: `boolean`  
端点是否在Range中。

```js
// isPointInRange (main)
var root = Parser.parse('abcd'),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 3);
assert.equal(range, 'bc');
assert.ok(!range.isPointInRange(firstChild, 0));
assert.ok(range.isPointInRange(firstChild, 2));
assert.ok(!range.isPointInRange(firstChild, 4));
range.selectNodeContents(firstChild);
assert.ok(!range.isPointInRange(root, 0));
assert.ok(!range.isPointInRange(root, 1));
```

</details>

## cloneRange

<details>
	<summary>展开</summary>

**returns**: `AstRange`  
复制 AstRange 对象。

```js
// cloneRange (main)
var root = Parser.parse('a'),
	range = root.createRange();
range.setStart(root, 0);
range.setEnd(root, 1);
assert.deepStrictEqual(range.cloneRange(), range);
```

</details>

## detach

<details>
	<summary>展开</summary>

清空 Range 对象。

```js
// detach (main)
var root = Parser.parse('a'),
	range = root.createRange();
range.setStart(root, 0);
range.setEnd(root, 1);
range.detach();
```

</details>

## deleteContents

<details>
	<summary>展开</summary>

删除 Range 中的内容。

```js
// deleteContents (main)
var root = Parser.parse('ab[[c]]{{d}}e'),
	{firstChild, lastChild} = root,
	range = root.createRange();
assert.equal(firstChild, 'ab');
assert.equal(lastChild, 'e');
range.setStart(firstChild, 0);
range.setEnd(firstChild, 1);
assert.equal(range, 'a');
range.deleteContents();
assert.equal(root, 'b[[c]]{{d}}e');
assert.strictEqual(range.startContainer, firstChild);
assert.strictEqual(range.startOffset, 0);
assert.strictEqual(range.endContainer, firstChild);
assert.strictEqual(range.endOffset, 0);
range.detach();
range.setStart(root, 2);
range.setEnd(lastChild, 1);
assert.equal(range, '{{d}}e');
range.deleteContents();
assert.equal(root, 'b[[c]]');
assert.strictEqual(range.startContainer, root);
assert.strictEqual(range.startOffset, 2);
assert.strictEqual(range.endContainer, root);
assert.strictEqual(range.endOffset, 2);
range.setStart(firstChild, 0);
assert.ok(range, 'b[[c]]');
range.deleteContents();
assert.equal(root, '');
assert.strictEqual(range.startContainer, root);
assert.strictEqual(range.startOffset, 1);
assert.strictEqual(range.endContainer, root);
assert.strictEqual(range.endOffset, 1);
```

</details>

## getBoundingClientRect

<details>
	<summary>展开</summary>

**returns**: `{top: number, left: number, height: number, left: number}`  
获取行列位置和大小。

```js
// getBoundingClientRect (main)
var root = Parser.parse('ab\n[[c]]'),
	{firstChild} = root,
	range = root.createRange();
assert.equal(firstChild, 'ab\n');
range.setStart(firstChild, 1);
range.setEnd(firstChild, 2);
assert.equal(range, 'b');
assert.deepStrictEqual(range.getBoundingClientRect(), {
	top: 0,
	left: 1,
	height: 1,
	width: 1,
});
range.setEnd(root, 2);
assert.equal(range, 'b\n[[c]]');
assert.deepStrictEqual(range.getBoundingClientRect(), {
	top: 0,
	left: 1,
	height: 2,
	width: 5,
});
```

</details>

## insertNode

<details>
	<summary>展开</summary>

**param**: `AstNode | string` 插入的节点  
在起始位置插入节点。

```js
// insertNode (main)
var root = Parser.parse('abcd[[e]]'),
	{firstChild} = root,
	range = root.createRange(),
	endContainer;
range.setStart(firstChild, 1);
range.setEnd(firstChild, 3);
assert.equal(range, 'bc');
range.insertNode('f');
assert.equal(root, 'afbcd[[e]]');
assert.equal(range, 'bc');
range.setEnd(root, 4);
range.setStart(range.startContainer, 1);
assert.equal(range, 'cd[[e]]');
range.insertNode('g');
assert.equal(root, 'afbgcd[[e]]');
assert.equal(range, 'cd[[e]]');
range.insertNode('h');
assert.equal(root, 'afbghcd[[e]]');
assert.equal(range, 'cd[[e]]');
range.setEnd(range.startContainer, 2);
assert.equal(range, 'cd');
range.insertNode('i');
assert.equal(root, 'afbghicd[[e]]');
assert.equal(range, 'cd');
range.setStart(root, 1);
assert.equal(range, 'fbghicd');
range.insertNode('j');
assert.equal(root, 'ajfbghicd[[e]]');
assert.equal(range, 'fbghicd');
({endContainer} = range);
range.detach();
range.setStart(root, 0);
range.insertNode('k');
assert.equal(root, 'kajfbghicd[[e]]');
range.setStart(endContainer, 1);
range.insertNode('l');
assert.equal(root, 'kajfbghicld[[e]]');
```

</details>

## extractContents

<details>
	<summary>展开</summary>

**returns**: [`AstNode[]`](./AstNode)  
获取范围内的全部节点。

```js
// extractContents (main)
var root = Parser.parse('abc'),
	{firstChild} = root,
	range = root.createRange();
assert.equal(firstChild, 'abc');
range.setStart(firstChild, 0);
range.setEnd(firstChild, 0);
assert.equal(range, '');
assert.deepStrictEqual(range.extractContents(), []);
range.setEnd(firstChild, 3);
assert.equal(range, 'abc');
assert.deepStrictEqual(
	range.extractContents(),
	[root.createTextNode('abc')],
);
range.setStart(firstChild, 1);
range.setEnd(firstChild, 2);
assert.equal(range, 'b');
assert.deepStrictEqual(
	range.extractContents(),
	[root.createTextNode('b')],
);
range.setEnd(root, 3);
assert.equal(range, 'bc');
assert.deepStrictEqual(range.extractContents(), [
	root.createTextNode('b'),
	root.createTextNode('c'),
]);
range.setStart(root, 0);
assert.equal(range, 'abc');
assert.deepStrictEqual(range.extractContents(), [
	root.createTextNode('a'),
	root.createTextNode('b'),
	root.createTextNode('c'),
]);
```

</details>

## cloneContents

<details>
	<summary>展开</summary>

**returns**: [`AstNode[]`](./AstNode)  
拷贝范围内的全部节点。

```js
// cloneContents (main)
var root = Parser.parse('ab<p>'),
	{firstChild} = root,
	range = root.createRange(),
	cloned;
assert.equal(firstChild, 'ab');
range.setStart(firstChild, 1);
range.setEnd(root, 2);
assert.equal(range, 'b<p>');
cloned = range.cloneContents();
assert.deepStrictEqual(cloned, [
	root.createTextNode('b'),
	root.createElement('p'),
]);
```

</details>
