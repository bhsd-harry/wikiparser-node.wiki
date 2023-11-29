<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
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
	- [intersectsNode](#intersectsnode)
	- [cloneRange](#clonerange)
	- [deleteContents](#deletecontents)
	- [getBoundingClientRect](#getboundingclientrect)
	- [insertNode](#insertnode)
	- [extractContents](#extractcontents)
	- [cloneContents](#clonecontents)
</details>

## Other Languages

- [简体中文](./AstRange)

# Introduction

Modeled after the [Range](https://developer.mozilla.org/en-US/docs/Web/API/Range) class, the properties and methods are also very similar to the Range class.

All of the following properties and methods are not available in the [Mini](./Home.en#mini) and [Browser](./Home.en#browser) versions. 

# Properties

## startContainer

<details>
	<summary>Expand</summary>

**type**: [`AstNode`](./AstNode.en)  
The container of the starting point, read-only.

```js
// startContainer
var root = Parser.parse(''),
	range = root.createRange();
range.setStart(root, 0);
assert.strictEqual(range.startContainer, root);
```
</details>

## startOffset

<details>
	<summary>Expand</summary>

**type**: `number`  
The position of the starting point, read-only.

```js
// startOffset
var root = Parser.parse(''),
	range = root.createRange();
range.setStart(root, 0);
assert.strictEqual(range.startOffset, 0);
```
</details>

## startIndex

<details>
	<summary>Expand</summary>

**type**: `number`  
The absolute position of the starting point, read-only.

```js
// startIndex
var root = Parser.parse('[[a]]b'),
	range = root.createRange();
range.setStart(root, 1);
assert.strictEqual(range.startIndex, 5);
```
</details>

## startPos

<details>
	<summary>Expand</summary>

**type**: `{top: number, left: number}`  
The row and column position of the starting point, read-only.

```js
// startPos
var root = Parser.parse('[[a]]b'),
	range = root.createRange();
range.setStart(root, 1);
assert.deepStrictEqual(range.startPos, {top: 0, left: 5});
```
</details>

## endContainer

<details>
	<summary>Expand</summary>

**type**: [`AstNode`](./AstNode.en)  
The container of the end point, read-only.

```js
// endContainer
var root = Parser.parse(''),
	range = root.createRange();
range.setEnd(root, 0);
assert.strictEqual(range.endContainer, root);
```
</details>

## endOffset

<details>
	<summary>Expand</summary>

**type**: `number`  
The position of the end point, read-only.

```js
// endOffset
var root = Parser.parse(''),
	range = root.createRange();
range.setEnd(root, 0);
assert.strictEqual(range.endOffset, 0);
```
</details>

## endIndex

<details>
	<summary>Expand</summary>

**type**: `number`  
The absolute position of the end point, read-only.

```js
// endIndex
var root = Parser.parse('[[a]]b'),
	range = root.createRange();
range.setEnd(root, 1);
assert.strictEqual(range.endIndex, 5);
```
</details>

## endPos

<details>
	<summary>Expand</summary>

**type**: `{top: number, left: number}`  
The row and column position of the end point, read-only.

```js
// endPos
var root = Parser.parse('[[a]]b'),
	range = root.createRange();
range.setEnd(root, 1);
assert.deepStrictEqual(range.endPos, {top: 0, left: 5});
```
</details>

## collapsed

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether the starting and ending positions are coincident, read-only.

```js
// collapsed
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
	<summary>Expand</summary>

**type**: [`AstNode`](./AstNode.en)  
The closest common ancestor of the starting and ending points, read-only.

```js
// commonAncestorContainer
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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode.en) Container of the starting point  
**param**: `number` Position of the starting point  
Set the starting point.
</details>

## setEnd

<details>
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode.en) Container of the end point  
**param**: `number` Position of the end point  
Set the end point.
</details>

## setStartAfter

<details>
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode.en) Node  
Set the starting point after the node.

```js
// setStartAfter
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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode.en) Node  
Set the end point after the node.

```js
// setEndAfter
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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode.en) Node  
Set the starting point before the node.

```js
// setStartBefore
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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode.en) Node  
Set the end point before the node.

```js
// setEndBefore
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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode.en) Node  
Set the Range to contain the entire contents of the node.

```js
// selectNodeContents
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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode.en) Node  
Set the Range to contain the entire node.

```js
// selectNode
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
	<summary>Expand</summary>

**param**: `boolean` Whether to collapse to the start point  
Collapse the Range to the start or end point.

```js
// collapse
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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode.en) Container of the point  
**param**: `number` Position of the point  
**returns**: `-1 | 0 | 1`  
Compare the position of the point with the Range.

```js
// comparePoint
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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode.en) Container of the point  
**param**: `number` Position of the point  
**returns**: `boolean`  
Whether the point is in the Range.

```js
// isPointInRange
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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode.en) Node  
**returns**: `boolean`  
Whether the Range intersects with the node.

```js
// intersectsNode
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
	<summary>Expand</summary>

**returns**: `AstRange`  
Clone the AstRange object.

```js
// cloneRange
var root = Parser.parse('a'),
	range = root.createRange();
range.setStart(root, 0);
range.setEnd(root, 1);
assert.deepStrictEqual(range.cloneRange(), range);
```
</details>

## deleteContents

<details>
	<summary>Expand</summary>

Delete the contents of the Range.

```js
// deleteContents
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
	<summary>Expand</summary>

**returns**: `{top: number, left: number, height: number, left: number}`  
Get the row and column position and size of the Range.

```js
// getBoundingClientRect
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
	<summary>Expand</summary>

**param**: `AstNode | string` Node or text to insert  
Insert a node or text at the starting point.

```js
// insertNode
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
	<summary>Expand</summary>

**returns**: `AstNode[]`  
Get all the nodes in the Range when possible.

```js
// extractContents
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
	<summary>Expand</summary>

**returns**: `AstNode[]`  
Clone all the nodes in the Range when possible.

```js
// cloneContents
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
