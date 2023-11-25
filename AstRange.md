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
	- [setStartIndex](#setstartindex)
	- [setEndIndex](#setendindex)
	- [setStartPoint](#setstartpoint)
	- [setEndPoint](#setendpoint)
	- [selectNodeContents](#selectnodecontents)
	- [selectNode](#selectnode)
	- [collapse](#collapse)
	- [comparePoint](#comparepoint)
	- [isPointInRange](#ispointinrange)
	- [intersectsNode](#intersectsnode)
	- [cloneRange](#clonerange)
	- [deleteContents](#deletecontents)
	- [getBoundingClientRect](#getboundingclientrect)
	- [insertNode](#insertnode)
	- [extractContents](#extractcontents)
	- [cloneContents](#clonecontents)
</details>

# 简介

仿照 [Range](https://developer.mozilla.org/en-US/docs/Web/API/Range) 类设计，属性和方法也和 Range 类非常相似。

以下所有属性和方法在 [Mini](./Home#mini) 和 [Browser](./Home#browser) 版本中均不可用。 

# Properties

## startContainer

<details>
	<summary>展开</summary>

**type**: [`AstNode`](./AstNode)  
起点容器，只读。

```js
var root = Parser.parse(''),
	range = root.createRange();
range.setStart(root, 0);
assert.strictEqual(range.startContainer, root);
```
</details>

## startOffset

<details>
	<summary>展开</summary>

**type**: `number`  
起点位置，只读。

```js
var root = Parser.parse(''),
	range = root.createRange();
range.setStart(root, 0);
assert.strictEqual(range.startOffset, 0);
```
</details>

## startIndex

<details>
	<summary>展开</summary>

**type**: `number`  
起点绝对位置，只读。

```js
var root = Parser.parse('[[a]]b'),
	range = root.createRange();
range.setStart(root, 1);
assert.strictEqual(range.startIndex, 5);
```
</details>

## startPos

<details>
	<summary>展开</summary>

**type**: `{top: number, left: number}`  
起点行列位置，只读。

```js
var root = Parser.parse('[[a]]b'),
	range = root.createRange();
range.setStart(root, 1);
assert.deepStrictEqual(range.startPos, {top: 0, left: 5});
```
</details>

## endContainer

<details>
	<summary>展开</summary>

**type**: [`AstNode`](./AstNode)  
终点容器，只读。

```js
var root = Parser.parse(''),
	range = root.createRange();
range.setEnd(root, 0);
assert.strictEqual(range.endContainer, root);
```
</details>

## endOffset

<details>
	<summary>展开</summary>

**type**: `number`  
终点位置，只读。

```js
var root = Parser.parse(''),
	range = root.createRange();
range.setEnd(root, 0);
assert.strictEqual(range.endOffset, 0);
```
</details>

## endIndex

<details>
	<summary>展开</summary>

**type**: `number`  
终点绝对位置，只读。

```js
var root = Parser.parse('[[a]]b'),
	range = root.createRange();
range.setEnd(root, 1);
assert.strictEqual(range.endIndex, 5);
```
</details>

## endPos

<details>
	<summary>展开</summary>

**type**: `{top: number, left: number}`  
终点行列位置，只读。

```js
var root = Parser.parse('[[a]]b'),
	range = root.createRange();
range.setEnd(root, 1);
assert.deepStrictEqual(range.endPos, {top: 0, left: 5});
```
</details>

## collapsed

<details>
	<summary>展开</summary>

**type**: `boolean`  
起始和终止位置是否重合，只读。

```js
var root = Parser.parse('a'),
	range = root.createRange();
range.setStart(root, 0);
range.setEnd(root, 0);
assert(range.collapsed);
range.setEnd(root, 1);
assert.strictEqual(range.collapsed, false);
```
</details>

## commonAncestorContainer

<details>
	<summary>展开</summary>

**type**: [`AstNode`](./AstNode)  
最近的公共祖先，只读。

```js
var root = Parser.parse('a[[b]]'),
	{firstChild, lastChild} = root,
	range = root.createRange();
assert.equal(firstChild, 'a');
assert.equal(lastChild, '[[b]]');
range.setStart(firstChild, 0);
range.setEnd(firstChild, 1);
assert.strictEqual(range.commonAncestorContainer, firstChild);
range.setEnd(lastChild, 0);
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
var root = Parser.parse('a'),
	{firstChild} = root,
	range = root.createRange();
range.setEndBefore(firstChild);
assert.strictEqual(range.endContainer, root);
assert.strictEqual(range.endOffset, 0);
```
</details>

## setStartIndex

<details>
	<summary>展开</summary>

**param**: [`Token`](./Token) 根节点  
**param**: `number` 字符位置  
根据字符位置设置起点。注意设置后的起点可能不完全吻合指定的字符位置。

```js
var root = Parser.parse('[[a]]'),
	{firstChild} = root,
	range = root.createRange();
range.setStartIndex(root, 1);
assert.equal(firstChild, '[[a]]');
assert.strictEqual(range.startContainer, firstChild);
assert.strictEqual(range.startOffset, 0);
assert.strictEqual(range.startIndex, 2); // 不是指定的 `1`
```
</details>

## setEndIndex

<details>
	<summary>展开</summary>

**param**: [`Token`](./Token) 根节点  
**param**: `number` 字符位置  
根据字符位置设置终起点。注意设置后的终点可能不完全吻合指定的字符位置。

```js
var root = Parser.parse('[[a]]'),
	{firstChild} = root,
	range = root.createRange();
range.setEndIndex(root, 1);
assert.equal(firstChild, '[[a]]');
assert.strictEqual(range.endContainer, firstChild);
assert.strictEqual(range.endOffset, 0);
assert.strictEqual(range.endIndex, 2); // 不是指定的 `1`
```
</details>

## setStartPoint

<details>
	<summary>展开</summary>

**param**: [`Token`](./Token) 根节点  
**param**: `number` 列号  
**param**: `number` 行号  
根据行列号设置起点。注意设置后的起点可能不完全吻合指定的行列位置。

```js
var root = Parser.parse('[[a]]'),
	{firstChild} = root,
	range = root.createRange();
range.setStartPoint(root, 1, 0);
assert.equal(firstChild, '[[a]]');
assert.strictEqual(range.startContainer, firstChild);
assert.strictEqual(range.startOffset, 0);
assert.deepStrictEqual(range.startPos, {top: 0, left: 2}); // 不是指定的 `{top:0, left: 1}`
```
</details>

## setEndPoint

<details>
	<summary>展开</summary>

**param**: [`Token`](./Token) 根节点  
**param**: `number` 列号  
**param**: `number` 行号  
根据行列号设置终点。注意设置后的终点可能不完全吻合指定的行列位置。

```js
var root = Parser.parse('[[a]]'),
	{firstChild} = root,
	range = root.createRange();
range.setEndPoint(root, 1, 0);
assert.equal(firstChild, '[[a]]');
assert.strictEqual(range.endContainer, firstChild);
assert.strictEqual(range.endOffset, 0);
assert.deepStrictEqual(range.endPos, {top: 0, left: 2}); // 不是指定的 `{top:0, left: 1}`
```
</details>

## selectNodeContents

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 节点  
设置 Range 包含整个节点的内容。

```js
var {firstChild} = Parser.parse('[[a|b]]'),
	range = firstChild.createRange();
range.selectNodeContents(firstChild);
assert.equal(firstChild, '[[a|b]]');
assert.strictEqual(range.startContainer, firstChild);
assert.strictEqual(range.startOffset, 0);
assert.strictEqual(range.endContainer, firstChild);
assert.strictEqual(range.endOffset, 2);
```
</details>

## selectNode

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 节点  
设置 Range 包含整个节点。

```js
var root = Parser.parse('[[a|b]]'),
	{firstChild} = root,
	range = root.createRange();
range.selectNode(firstChild);
assert.equal(firstChild, '[[a|b]]');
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
var root = Parser.parse('abcd'),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 3);
assert.equal(range, 'bc');
assert.strictEqual(range.comparePoint(firstChild, 0), -1);
assert.strictEqual(range.comparePoint(firstChild, 2), 0);
assert.strictEqual(range.comparePoint(firstChild, 4), 1);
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
var root = Parser.parse('abcd'),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 3);
assert.equal(range, 'bc');
assert.strictEqual(range.isPointInRange(firstChild, 0), false);
assert(range.isPointInRange(firstChild, 2));
```
</details>

## intersectsNode

<details>
	<summary>展开</summary>

**param**: [`AstNode`](./AstNode) 节点  
**returns**: `boolean`  
是否与节点相交。

```js
var root = Parser.parse('ab[[c]]'),
	{firstChild, lastChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(root, 2);
assert.equal(firstChild, 'ab');
assert.equal(lastChild, '[[c]]');
assert.equal(range, 'b[[c]]');
assert(range.intersectsNode(firstChild));
assert(range.intersectsNode(lastChild));
```
</details>

## cloneRange

<details>
	<summary>展开</summary>

**returns**: `AstRange`  
复制 AstRange 对象。

```js
var root = Parser.parse('a'),
	range = root.createRange();
range.setStart(root, 0);
range.setEnd(root, 1);
assert.deepStrictEqual(range.cloneRange(), range);
```
</details>

## deleteContents

<details>
	<summary>展开</summary>

删除 Range 中的内容。

```js
var root = Parser.parse('ab[[c]]'),
	{firstChild, lastChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(root, 2);
assert.equal(firstChild, 'ab');
assert.equal(lastChild, '[[c]]');
assert.equal(range, 'b[[c]]');
range.deleteContents();
assert(root, 'a');
```
</details>

## getBoundingClientRect

<details>
	<summary>展开</summary>

**returns**: `{top: number, left: number, height: number, left: number}`  
获取行列位置和大小。

```js
var root = Parser.parse('ab\n[[c]]'),
	{firstChild, lastChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(root, 2);
assert.equal(firstChild, 'ab\n');
assert.equal(lastChild, '[[c]]');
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
var root = Parser.parse('ab'),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
assert.equal(firstChild, 'ab');
range.insertNode('c');
assert.equal(root, 'acb');
```
</details>

## extractContents

<details>
	<summary>展开</summary>

**returns**: `AstNode[]`  
在满足条件时获取范围内的全部节点。

```js
var root = Parser.parse('ab[[c]]'),
	{firstChild, lastChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(root, 2);
assert.equal(firstChild, 'ab');
assert.equal(lastChild, '[[c]]');
assert.equal(range, 'b[[c]]');
var extracted = range.extractContents();
assert.deepStrictEqual(extracted, [
	root.createTextNode('b'),
	lastChild,
]);
assert.strictEqual(extracted[1], lastChild);
```
</details>

## cloneContents

<details>
	<summary>展开</summary>

**returns**: `AstNode[]`  
在满足条件时拷贝范围内的全部节点。

```js
var root = Parser.parse('ab[[c]]'),
	{firstChild, lastChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(root, 2);
assert.equal(firstChild, 'ab');
assert.equal(lastChild, '[[c]]');
assert.equal(range, 'b[[c]]');
var cloned = range.cloneContents();
assert.deepStrictEqual(cloned, [
	root.createTextNode('b'),
	lastChild,
]);
assert(cloned[1] !== lastChild);
```
</details>
