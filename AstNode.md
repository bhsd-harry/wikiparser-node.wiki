<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [childNodes](#childnodes)
	- [firstChild](#firstchild)
	- [lastChild](#lastchild)
	- [parentNode](#parentnode)
	- [nextSibling](#nextsibling)
	- [previousSibling](#previoussibling)
	- [offsetHeight](#offsetheight)
	- [offsetWidth](#offsetwidth)
	- [nextElementSibling](#nextelementsibling)
	- [previousElementSibling](#previouselementsibling)
	- [isConnected](#isconnected)
	- [ownerDocument](#ownerdocument)
	- [eof](#eof)
	- [offsetTop](#offsettop)
	- [offsetLeft](#offsetleft)
	- [style](#style)
- [Methods](#methods)
	- [getRootNode](#getrootnode)
	- [posFromIndex](#posfromindex)
	- [getRelativeIndex](#getrelativeindex)
	- [getAbsoluteIndex](#getabsoluteindex)
	- [isEqualNode](#isequalnode)
	- [after](#after)
	- [before](#before)
	- [remove](#remove)
	- [replaceWith](#replacewith)
	- [contains](#contains)
	- [addEventListener](#addeventlistener)
	- [removeEventListener](#removeeventlistener)
	- [removeAllEventListener](#removealleventlistener)
	- [listEventListeners](#listeventlisteners)
	- [dispatchEvent](#dispatchevent)
	- [getAncestors](#getancestors)
	- [compareDocumentPosition](#comparedocumentposition)
	- [indexFromPos](#indexfrompos)
	- [getBoundingClientRect](#getboundingclientrect)
</details>

# 简介

AstNode 是所有[纯文本节点](./AstText)和[其他节点](./AstElement)的基类，仿照 [Node](https://developer.mozilla.org/en-US/docs/Web/API/Node) 类设计，属性和方法也和 Node 类非常相似。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser) 版本中可用。

# Properties

## childNodes

<details>
	<summary>✅ 展开</summary>

**type**: `AstNode[]`  
全部子节点构成的数组，只读。

```js
// childNodes
var root = Parser.parse('[[a]]b'),
	{firstChild, lastChild} = root;
assert.equal(firstChild, '[[a]]');
assert.equal(lastChild, 'b');
assert.deepStrictEqual(root.childNodes, [firstChild, lastChild]);
```
</details>

## firstChild

<details>
	<summary>✅ 展开</summary>

**type**: `AstNode`  
首位子节点，只读。
</details>

## lastChild

<details>
	<summary>✅ 展开</summary>

**type**: `AstNode`  
末位子节点，只读。
</details>

## parentNode

<details>
	<summary>✅ 展开</summary>

**type**: [`Token`](./Token)  
父节点，只读。

```js
// parentNode
var root = Parser.parse('a'),
	{firstChild} = root;
assert.equal(firstChild, 'a');
assert.strictEqual(firstChild.parentNode, root);
```
</details>

## nextSibling

<details>
	<summary>✅ 展开</summary>

**type**: `AstNode`  
后一个兄弟节点，只读。

```js
// nextSibling
var {firstChild, lastChild} = Parser.parse('[[a]]b');
assert.equal(firstChild, '[[a]]');
assert.equal(lastChild, 'b');
assert.strictEqual(firstChild.nextSibling, lastChild);
```
</details>

## previousSibling

<details>
	<summary>✅ 展开</summary>

**type**: `AstNode`  
前一个兄弟节点，只读。

```js
// previousSibling
var {firstChild, lastChild} = Parser.parse('a[[b]]');
assert.equal(firstChild, 'a');
assert.equal(lastChild, '[[b]]');
assert.strictEqual(lastChild.previousSibling, firstChild);
```
</details>

## offsetHeight

<details>
	<summary>✅ 展开</summary>

**type**: `number`  
行数，只读。

```js
// offsetHeight
var root = Parser.parse('a\nb');
assert.strictEqual(root.offsetHeight, 2);
```
</details>

## offsetWidth

<details>
	<summary>✅ 展开</summary>

**type**: `number`  
最后一行的列数，只读。

```js
// offsetWidth
var root = Parser.parse('a\nb');
assert.strictEqual(root.offsetWidth, 1);
```
</details>

## nextElementSibling

<details>
	<summary>展开</summary>

**type**: [`Token`](./Token)  
后一个非文本兄弟节点，只读。

```js
// nextElementSibling
var {firstChild, lastChild} = Parser.parse('[[a]]b{{c}}');
assert.equal(firstChild, '[[a]]');
assert.equal(lastChild, '{{c}}');
assert.strictEqual(firstChild.nextElementSibling, lastChild);
```
</details>

## previousElementSibling

<details>
	<summary>展开</summary>

**type**: [`Token`](./Token)  
前一个非文本兄弟节点，只读。

```js
// previousElementSibling
var {firstChild, lastChild} = Parser.parse('[[a]]b{{c}}');
assert.equal(firstChild, '[[a]]');
assert.equal(lastChild, '{{c}}');
assert.strictEqual(lastChild.previousElementSibling, firstChild);
```
</details>

## isConnected

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否具有根节点，只读。

```js
// isConnected
var {firstChild} = Parser.parse('a');
assert(firstChild.isConnected);
firstChild.remove();
assert.strictEqual(firstChild.isConnected, false);
```
</details>

## ownerDocument

<details>
	<summary>展开</summary>

**type**: [`Token`](./Token)  
不是自身的根节点，只读。

```js
// ownerDocument
var root = Parser.parse('a');
assert.strictEqual(root.firstChild.ownerDocument, root);
assert.strictEqual(root.ownerDocument, undefined);
```
</details>

## eof

<details>
	<summary>展开</summary>

**type**: `boolean`  
后方是否还有其他节点（不含后代），只读。

```js
// eof
var {firstChild, lastChild} = Parser.parse('a[[b]]');
assert.equal(firstChild, 'a');
assert.equal(lastChild, '[[b]]');
assert.strictEqual(firstChild.eof, false);
assert(lastChild.eof);
```
</details>

## offsetTop

<details>
	<summary>展开</summary>

**type**: `number`  
相对于父容器的行号（从 `0` 开始计数），只读。

```js
// offsetTop
var {lastChild} = Parser.parse('a\n[[b]]');
assert.equal(lastChild, '[[b]]');
assert.strictEqual(lastChild.offsetTop, 1);
```
</details>

## offsetLeft

<details>
	<summary>展开</summary>

**type**: `number`  
相对于父容器的列号（从 `0` 开始计数），只读。

```js
// offsetLeft
var {lastChild} = Parser.parse('a[[b]]');
assert.equal(lastChild, '[[b]]');
assert.strictEqual(lastChild.offsetLeft, 1);
```
</details>

## style

<details>
	<summary>展开</summary>

**type**: `{top: number, left: number, height: number, width: number, padding: number}`  
位置、大小和 padding，只读。

```js
// style
var {lastChild} = Parser.parse('a\n[[b]]');
assert.equal(lastChild, '[[b]]');
assert.deepStrictEqual(lastChild.style, {
	top: 1,
	left: 0,
	height: 1,
	width: 5,
	padding: 2,
});
```
</details>

# Methods

## getRootNode

<details>
	<summary>✅ 展开</summary>

**returns**: [`Token`](./Token)  
获取根节点。

```js
// getRootNode
var root = Parser.parse('a'),
    {firstChild} = root;
assert.strictEqual(firstChild.getRootNode(), root);
```
</details>

## posFromIndex

<details>
	<summary>✅ 展开</summary>

**param**: `number` 字符位置  
**returns**: `{top: number, left: number}`  
将字符位置转换为行列号。

```js
// posFromIndex
var root = Parser.parse('a\nb');
assert.deepStrictEqual(root.posFromIndex(3), {top: 1, left: 1});
assert.strictEqual(root.posFromIndex(4), undefined);
```
</details>

## getRelativeIndex

<details>
	<summary>✅ 展开</summary>

**returns**: `number`  
获取当前节点相对于父节点的字符位置。

```js
// getRelativeIndex
var {lastChild: link} = Parser.parse('a[[b]]'),
    {lastChild} = link;
assert.equal(link, '[[b]]');
assert.equal(lastChild, 'b');
assert.strictEqual(link.getRelativeIndex(), 1);
assert.strictEqual(lastChild.getRelativeIndex(), 2);
```
</details>

## getAbsoluteIndex

<details>
	<summary>✅ 展开</summary>

**returns**: `number`  
获取当前节点的绝对位置。

```js
// getAbsoluteIndex
var {lastChild: {lastChild}} = Parser.parse('a[[b]]');
assert.equal(lastChild, 'b');
assert.strictEqual(lastChild.getAbsoluteIndex(), 3);
```
</details>

## isEqualNode

<details>
	<summary>展开</summary>

**param**: `AstNode` 待比较的节点  
**returns**: `boolean`  
是否是全同节点。

```js
// isEqualNode
var a = Parser.parse('[[a]]'),
    b = Parser.parse('[[a]]');
assert.strictEqual(a.isEqualNode(b), true);
```
</details>

## after

<details>
	<summary>展开</summary>

**param**: `AstNode | string` 插入节点  
在后方批量插入兄弟节点。

```js
// after
var root = Parser.parse('a'),
    {firstChild} = root;
firstChild.after('b', 'c');
assert.equal(root, 'abc');
```
</details>

## before

<details>
	<summary>展开</summary>

**param**: `AstNode | string` 插入节点  
在前方批量插入兄弟节点。

```js
// before
var root = Parser.parse('a'),
    {firstChild} = root;
firstChild.before('b', 'c');
assert.equal(root, 'bca');
```
</details>

## remove

<details>
	<summary>展开</summary>

移除当前节点。

```js
// remove
var root = Parser.parse('a'),
    {firstChild} = root;
firstChild.remove();
assert.equal(root, '');
```
</details>

## replaceWith

<details>
	<summary>展开</summary>

**param**: `AstNode | string` 插入节点  
将当前节点批量替换为新的节点。

```js
// replaceWith
var root = Parser.parse('a'),
    {firstChild} = root;
firstChild.replaceWith('b', 'c');
assert.equal(root, 'bc');
```
</details>

## contains

<details>
	<summary>展开</summary>

**param**: `AstNode` 待检测节点  
是否是自身或后代节点。

```js
// contains
var root = Parser.parse('a'),
    {firstChild} = root;
assert(root.contains(root));
assert(root.contains(firstChild));
assert.strictEqual(firstChild.contains(root), false);
```
</details>

## addEventListener

<details>
	<summary>展开</summary>

**param**: `string | string[]` 事件类型  
**param**: `Function` 监听函数  
**param**: `{once?: boolean}` 选项  
添加事件监听。需搭配 [`dispatchEvent`](#dispatchevent) 方法使用。
</details>

## removeEventListener

<details>
	<summary>展开</summary>

**param**: `string | string[]` 事件类型  
**param**: `Function` 监听函数  
移除事件监听。
</details>

## removeAllEventListener

<details>
	<summary>展开</summary>

**param**: `string | string[]` 事件类型  
移除事件的所有监听。
</details>

## listEventListeners

<details>
	<summary>展开</summary>

**param**: `string` 事件类型  
列举事件监听。

```js
// listEventListeners
var {firstChild} = Parser.parse('[[a]]'),
	listeners = firstChild.listEventListeners('remove');
assert.strictEqual(listeners.length, 1);
assert.strictEqual(listeners[0].name, 'linkListener'); // 解析器预置的监听函数
```
</details>

## dispatchEvent

<details>
	<summary>展开</summary>

**param**: `Event` 事件对象  
**param**: `any` 事件数据  
触发事件。
</details>

## getAncestors

<details>
	<summary>展开</summary>

**returns**: `Token[]`  
获取所有祖先节点（自下而上）。

```js
// getAncestors
var root = Parser.parse('[[a]]'),
    {firstChild: link} = root,
    {firstChild} = link;
assert.equal(link, '[[a]]');
assert.equal(firstChild, 'a');
assert.deepStrictEqual(firstChild.getAncestors(), [link, root]);
```
</details>

## compareDocumentPosition

<details>
	<summary>展开</summary>

**param**: `AstNode`  
**returns**: `number`  
比较和另一个节点的相对位置。

```js
// compareDocumentPosition
var root = Parser.parse('[[a]]b'),
    {firstChild: {firstChild}, lastChild} = root;
assert.equal(firstChild, 'a');
assert.equal(lastChild, 'b');
assert.strictEqual(root.compareDocumentPosition(root), 0);
assert(root.compareDocumentPosition(firstChild) < 0);
assert(firstChild.compareDocumentPosition(root) > 0);
assert(firstChild.compareDocumentPosition(lastChild) < 0);
assert(lastChild.compareDocumentPosition(firstChild) > 0);
```
</details>

## indexFromPos

<details>
	<summary>展开</summary>

**param**: `number` 行号  
**param**: `number` 列号  
**returns**: `number`  
将字符位置转换为行列号。

```js
// indexFromPos
var root = Parser.parse('a\nb');
assert.strictEqual(root.indexFromPos(1, 1), 3);
assert.strictEqual(root.indexFromPos(2, 0), undefined);
```
</details>

## getBoundingClientRect

<details>
	<summary>展开</summary>

**returns**: `{top: number, left: number, height: number, width: number}`  
获取当前节点的行列位置和大小。

```js
// getBoundingClientRect
var {lastChild} = Parser.parse('a\n[[b]]');
assert.equal(lastChild, '[[b]]');
assert.deepStrictEqual(lastChild.getBoundingClientRect(), {
	top: 1,
	left: 0,
	height: 1,
	width: 5,
});
```
</details>
