<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [startContainer](#startcontainer)
	- [startOffset](#startoffset)
	- [endContainer](#endcontainer)
	- [endOffset](#endoffset)
	- [collapsed](#collapsed)
	- [commonAncestorContainer](#commonancestorcontainer)
	- [childNodes](#childnodes)
	- [firstChild](#firstchild)
	- [lastChild](#lastchild)
	- [children](#children)
	- [firstElementChild](#firstelementchild)
	- [lastElementChild](#lastelementchild)
	- [childElementCount](#childelementcount)
	- [offsetHeight](#offsetheight)
	- [offsetWidth](#offsetwidth)
- [Methods](#methods)
	- [destroy](#destroy)
	- [setStart](#setstart)
	- [setEnd](#setend)
	- [setStartAfter](#setstartafter)
	- [setEndAfter](#setendafter)
	- [setStartBefore](#setstartbefore)
	- [setEndBefore](#setendbefore)
	- [selectNodeContents](#selectnodecontents)
	- [selectNode](#selectnode)
	- [collapse](#collapse)
	- [getStartIndex](#getstartindex)
	- [getStartPos](#getstartpos)
	- [getEndIndex](#getendindex)
	- [getEndPos](#getendpos)
	- [comparePoint](#comparepoint)
	- [isPointInRange](#ispointinrange)
	- [cloneRange](#clonerange)
	- [detach](#detach)
	- [deleteContents](#deletecontents)
	- [remove](#remove)
	- [getBoundingClientRect](#getboundingclientrect)
	- [getClientRects](#getclientrects)
	- [insertNode](#insertnode)
	- [before](#before)
	- [after](#after)
	- [replaceWith](#replacewith)
	- [append](#append)
	- [prepend](#prepend)
	- [removeChild](#removechild)
	- [extractContents](#extractcontents)
	- [cloneContents](#clonecontents)
	- [getRootNode](#getrootnode)
	- [closest](#closest)
	- [querySelector](#queryselector)
	- [getElementByTypes](#getelementbytypes)
	- [getElementById](#getelementbyid)
	- [querySelectorAll](#queryselectorall)
	- [getElementsByClassName](#getelementsbyclassname)
	- [getElementsByTagName](#getelementsbytagname)
	- [escape](#escape)

</details>

# Other Languages

- [English](./AstRange-%28EN%29)

# 简介

仿照 [Range](https://developer.mozilla.org/en-US/docs/Web/API/Range) 类设计，属性和方法也和 Range 类非常相似。主要的区别在于 AstRange 的起点和终点间必须为同一节点的连续子节点。

以下所有属性和方法在 [Mini](./Home#wikilint) 和 [Browser](./Home#浏览器版本) 版本中均不可用。

# Properties

## startContainer

<details>
	<summary>展开</summary>

**type**: [`AstNode`](./AstNode)  
起点容器，只读。

```js
// startContainer (main)
var root = Parser.parse("[[a]]bc"),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, "bc");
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
var root = Parser.parse("[[a]]bc"),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, "bc");
range.setStart(root, 1);
assert.strictEqual(range.startOffset, 1);
range.setStart(lastChild, 1);
assert.strictEqual(range.startOffset, 1);
```

</details>

## endContainer

<details>
	<summary>展开</summary>

**type**: [`AstNode`](./AstNode)  
终点容器，只读。

```js
// endContainer (main)
var root = Parser.parse("[[a]]bc"),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, "bc");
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
var root = Parser.parse("[[a]]bc"),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, "bc");
range.setEnd(root, 1);
assert.strictEqual(range.endOffset, 1);
range.setEnd(lastChild, 1);
assert.strictEqual(range.endOffset, 1);
```

</details>

## collapsed

<details>
	<summary>展开</summary>

**type**: `boolean`  
起始和终止位置是否重合，只读。

```js
// collapsed (main)
var root = Parser.parse("[[a]]b"),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, "b");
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
var root = Parser.parse("[[a]]b"),
	{firstChild, lastChild} = root,
	range = root.createRange();
assert.equal(firstChild, "[[a]]");
range.setStart(lastChild, 0);
range.setEnd(lastChild, 1);
assert.strictEqual(range.commonAncestorContainer, lastChild);
range.setStart(root, 0);
assert.strictEqual(range.commonAncestorContainer, root);
```

</details>

## childNodes

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**type**: [`AstNode[]`](./AstNode)  
Range 内包含的节点，只读。

```js
// childNodes (main)
var root = Parser.parse("abc[[d]]"),
	{firstChild, lastChild} = root,
	range = root.createRange();
assert.equal(firstChild, "abc");
assert.equal(lastChild, "[[d]]");
range.selectNodeContents(root);
assert.equal(range, "abc[[d]]");
assert.deepStrictEqual(range.childNodes, [firstChild, lastChild]);
range.setStart(firstChild, 0);
range.setEnd(firstChild, 2);
assert.equal(range, "ab");
assert.deepStrictEqual(
	range.extractContents(),
	[root.createTextNode("ab")],
);
```

</details>

## firstChild

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**type**: [`AstNode | undefined`](./AstNode)  
Range 内包含的第一个节点，只读。

```js
// firstChild (main)
var root = Parser.parse("[[a]]b"),
	range = root.createRange();
range.selectNodeContents(root);
assert.strictEqual(range.firstChild, root.firstChild);
```

</details>

## lastChild

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**type**: [`AstNode | undefined`](./AstNode)  
Range 内包含的最后一个节点，只读。

```js
// lastChild (main)
var root = Parser.parse("[[a]]b"),
	range = root.createRange();
range.selectNodeContents(root);
assert.strictEqual(range.lastChild, root.lastChild);
```

</details>

## children

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**type**: [`Token[]`](./Token)  
Range 内包含的非文本节点，只读。

```js
// children (main)
var root = Parser.parse("[[a]]b"),
	range = root.createRange();
range.selectNodeContents(root);
assert.deepStrictEqual(range.children, root.children);
```

</details>

## firstElementChild

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**type**: [`Token | undefined`](./Token)  
Range 内的第一个非文本节点，只读。

```js
// firstElementChild (main)
var root = Parser.parse("a[[b]]"),
	range = root.createRange();
range.selectNodeContents(root);
assert.strictEqual(range.firstElementChild, root.lastChild);
```

</details>

## lastElementChild

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**type**: [`Token | undefined`](./Token)  
Range 内的最后一个非文本节点，只读。

```js
// lastElementChild (main)
var root = Parser.parse("[[a]]b"),
	range = root.createRange();
range.selectNodeContents(root);
assert.strictEqual(range.lastElementChild, root.firstChild);
```

</details>

## childElementCount

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**type**: `number`  
Range 内包含的非文本节点数量，只读。

```js
// childElementCount (main)
var root = Parser.parse("[[a]]b"),
	range = root.createRange();
range.selectNodeContents(root);
assert.strictEqual(range.childElementCount, 1);
```

</details>

## offsetHeight

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**type**: `number`  
Range 的行数，只读。

```js
// offsetHeight (main)
var root = Parser.parse("[[a]]\nb"),
	range = root.createRange();
range.selectNodeContents(root);
assert.strictEqual(range.offsetHeight, 2);
```

</details>

## offsetWidth

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**type**: `number`  
Range 内最后一行的列数，只读。

```js
// offsetWidth (main)
var root = Parser.parse("[[a]]\nb"),
	range = root.createRange();
range.selectNodeContents(root);
assert.strictEqual(range.offsetWidth, 1);
```

</details>

# Methods

## destroy

<details>
	<summary>展开</summary>

*加入的版本：2.2.1*

销毁实例。

</details>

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
var root = Parser.parse("a"),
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
var root = Parser.parse("a"),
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
var root = Parser.parse("a"),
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
var root = Parser.parse("a"),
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
var root = Parser.parse("[[a]]b"),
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
var root = Parser.parse("[[a]]b"),
	{firstChild} = root,
	range = root.createRange();
assert.equal(firstChild, "[[a]]");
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
var root = Parser.parse("a"),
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

## getStartIndex

<details>
	<summary>展开</summary>

*加入的版本：2.4.0*

**returns**: `number`  
获得起点绝对位置。

```js
// getStartIndex (main)
var root = Parser.parse("[[a]]bc"),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, "bc");
range.setStart(root, 1);
assert.strictEqual(range.getStartIndex(), 5);
range.setStart(lastChild, 1);
assert.strictEqual(range.getStartIndex(), 6);
```

</details>

## getStartPos

<details>
	<summary>展开</summary>

*加入的版本：2.4.0*

**returns**: `{top: number, left: number}`  
获得起点行列位置。

```js
// getStartPos (main)
var root = Parser.parse("[[a]]\nb"),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, "\nb");
range.setStart(root, 1);
assert.deepStrictEqual(range.getStartPos(), {top: 0, left: 5});
range.setStart(lastChild, 1);
assert.deepStrictEqual(range.getStartPos(), {top: 1, left: 0});
```

</details>

## getEndIndex

<details>
	<summary>展开</summary>

*加入的版本：2.4.0*

**returns**: `number`  
获得终点绝对位置。

```js
// getEndIndex (main)
var root = Parser.parse("[[a]]bc"),
	{firstChild, lastChild} = root,
	range = root.createRange();
assert.equal(firstChild, "[[a]]");
assert.equal(lastChild, "bc");
range.setEnd(root, 1);
assert.strictEqual(range.getEndIndex(), 5);
range.setEnd(lastChild, 1);
assert.strictEqual(range.getEndIndex(), 6);
range.setEnd(firstChild, 1);
assert.strictEqual(range.getEndIndex(), 3);
range.setStart(firstChild, 0);
assert.strictEqual(range.getEndIndex(), 3);
```

</details>

## getEndPos

<details>
	<summary>展开</summary>

*加入的版本：2.4.0*

**returns**: `{top: number, left: number}`  
获得终点行列位置。

```js
// getEndPos (main)
var root = Parser.parse("[[a]]\nb"),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, "\nb");
range.setEnd(root, 1);
assert.deepStrictEqual(range.getEndPos(), {top: 0, left: 5});
range.setEnd(lastChild, 1);
assert.deepStrictEqual(range.getEndPos(), {top: 1, left: 0});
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
var root = Parser.parse("abcd"),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 3);
assert.equal(range, "bc");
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
var root = Parser.parse("abcd"),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 3);
assert.equal(range, "bc");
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
var root = Parser.parse("a"),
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
var root = Parser.parse("a"),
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
var root = Parser.parse("ab[[c]]{{d}}e"),
	{firstChild, lastChild} = root,
	range = root.createRange();
assert.equal(firstChild, "ab");
assert.equal(lastChild, "e");
range.setStart(firstChild, 1);
range.setEnd(firstChild, 2);
assert.equal(range, "b");
range.deleteContents();
assert.equal(root, "a[[c]]{{d}}e");
assert.strictEqual(range.startContainer, firstChild);
assert.strictEqual(range.startOffset, 1);
assert.strictEqual(range.endContainer, firstChild);
assert.strictEqual(range.endOffset, 1);
range.detach();
range.setStart(root, 2);
range.setEnd(lastChild, 1);
assert.equal(range, "{{d}}e");
range.deleteContents();
assert.equal(root, "a[[c]]");
assert.strictEqual(range.startContainer, root);
assert.strictEqual(range.startOffset, 2);
assert.strictEqual(range.endContainer, root);
assert.strictEqual(range.endOffset, 2);
range.setStart(firstChild, 0);
assert.equal(range, "a[[c]]");
range.deleteContents();
assert.equal(root, "");
assert.strictEqual(range.startContainer, root);
assert.strictEqual(range.startOffset, 1);
assert.strictEqual(range.endContainer, root);
assert.strictEqual(range.endOffset, 1);
```

</details>

## remove

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

[`deleteContents`](#deletecontents) 方法的别名。

</details>

## getBoundingClientRect

<details>
	<summary>展开</summary>

**returns**: `{top: number, left: number, height: number, left: number}`  
获取行列位置和大小。

```js
// getBoundingClientRect (main)
var root = Parser.parse("ab\n[[c]]"),
	{firstChild} = root,
	range = root.createRange();
assert.equal(firstChild, "ab\n");
range.setStart(firstChild, 1);
range.setEnd(firstChild, 2);
assert.equal(range, "b");
assert.deepStrictEqual(range.getBoundingClientRect(), {
	top: 0,
	left: 1,
	height: 1,
	width: 1,
});
range.setEnd(root, 2);
assert.equal(range, "b\n[[c]]");
assert.deepStrictEqual(range.getBoundingClientRect(), {
	top: 0,
	left: 1,
	height: 2,
	width: 5,
});
```

</details>

## getClientRects

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**returns**: `{top: number, left: number, height: number, left: number}[]`  
获取 Range 内节点的行列位置和大小。

```js
// getClientRects (main)
var root = Parser.parse("ab\n[[c]]"),
	range = root.createRange();
range.selectNodeContents(root);
assert.deepStrictEqual(range.getClientRects(), [
	{
		top: 0,
		left: 0,
		height: 2,
		width: 0,
	},
	{
		top: 1,
		left: 0,
		height: 1,
		width: 5,
	},
]);
```

</details>

## insertNode

<details>
	<summary>展开</summary>

**param**: `AstNode | string` 插入的节点  
**param**: `boolean` 是否在 Range 后插入，默认行为是插入到 Range 前  
在 Range 前或后插入节点。

```js
// insertNode (main)
var root = Parser.parse("abcd"),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 3);
assert.equal(range, "bc");
range.insertNode("e");
assert.equal(root, "aebcd");
assert.equal(range, "bc");
range.insertNode("f", true);
assert.equal(root, "aebcfd");
assert.equal(range, "bc");
```

</details>

## before

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**param**: `AstNode | string` 插入的节点  
在 Range 前插入节点。

```js
// before (main)
var root = Parser.parse("ab[[c]]"),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(root, 2);
assert.equal(range, "b[[c]]");
range.before("d", "e");
assert.equal(root, "adeb[[c]]");
assert.equal(range, "b[[c]]");
```

</details>

## after

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**param**: `AstNode | string` 插入的节点  
在 Range 后插入节点。

```js
// after (main)
var root = Parser.parse("abc"),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 2);
assert.equal(range, "b");
range.after("d", "e");
assert.equal(root, "abdec");
assert.equal(range, "b");
```

</details>

## replaceWith

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**param**: `AstNode | string` 新节点  
使用新节点或文本替换当前 Range。

```js
// replaceWith (main)
var root = Parser.parse("abc"),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 2);
assert.equal(range, "b");
range.replaceWith("d", "e");
assert.equal(root, "adec");
assert.equal(range, "de");
```

</details>

## append

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**param**: `AstNode | string` 插入的节点  
在 Range 末尾追加节点或文本。

```js
// append (main)
var root = Parser.parse("abc"),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 2);
assert.equal(range, "b");
range.append("d", "e");
assert.equal(root, "abdec");
assert.equal(range, "bde");
```

</details>

## prepend

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**param**: `AstNode | string` 插入的节点  
在 Range 开头追加节点或文本。

```js
// prepend (main)
var root = Parser.parse("abc"),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 2);
assert.equal(range, "b");
range.prepend("d", "e");
assert.equal(root, "adebc");
assert.equal(range, "deb");
```

</details>

## removeChild

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**param**: `AstNode` 移除的子节点  
从 Range 中移除子节点。

```js
// removeChild (main)
var root = Parser.parse("a[[b]]c"),
	{firstElementChild} = root,
	range = root.createRange();
assert.equal(firstElementChild, "[[b]]");
range.selectNodeContents(root);
range.removeChild(firstElementChild);
assert.equal(root, "ac");
assert.equal(range, "ac");
```

</details>

## extractContents

<details>
	<summary>展开</summary>

**returns**: [`AstNode[]`](./AstNode)  
获取 Range 内的全部节点。

```js
// extractContents (main)
var root = Parser.parse("abc"),
	{firstChild} = root,
	range = root.createRange();
assert.equal(firstChild, "abc");
range.setStart(firstChild, 0);
range.setEnd(firstChild, 0);
assert.equal(range, "");
assert.deepStrictEqual(range.extractContents(), []);
range.setEnd(firstChild, 3);
assert.equal(range, "abc");
assert.deepStrictEqual(
	range.extractContents(),
	[root.createTextNode("abc")],
);
range.setStart(firstChild, 1);
range.setEnd(firstChild, 2);
assert.equal(range, "b");
assert.deepStrictEqual(
	range.extractContents(),
	[root.createTextNode("b")],
);
range.setEnd(root, 3);
assert.equal(range, "bc");
assert.deepStrictEqual(range.extractContents(), [
	root.createTextNode("b"),
	root.createTextNode("c"),
]);
range.setStart(root, 0);
assert.equal(range, "abc");
assert.deepStrictEqual(range.extractContents(), [
	root.createTextNode("a"),
	root.createTextNode("b"),
	root.createTextNode("c"),
]);
```

</details>

## cloneContents

<details>
	<summary>展开</summary>

**returns**: [`AstNode[]`](./AstNode)  
拷贝 Range 内的全部节点。

```js
// cloneContents (main)
var root = Parser.parse("ab<p>"),
	{firstChild} = root,
	range = root.createRange(),
	cloned;
assert.equal(firstChild, "ab");
range.setStart(firstChild, 1);
range.setEnd(root, 2);
assert.equal(range, "b<p>");
cloned = range.cloneContents();
assert.deepStrictEqual(cloned, [
	root.createTextNode("b"),
	root.createElement("p"),
]);
```

</details>

## getRootNode

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**returns**: `AstNode`  
获取 Range 的根节点。

```js
// getRootNode (main)
var root = Parser.parse("abc"),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
assert.strictEqual(range.getRootNode(), root);
```

</details>

## closest

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**param**: `string` 选择器  
**returns**: [`Token | undefined`](./Token)  
获取与 Range 最近的符合选择器的祖先节点。这是一个 TypeScript [泛型函数](https://www.typescriptlang.org/docs/handbook/2/generics.html)。

TypeScript 示例：

```typescript
import type {LinkToken} from "wikiparser-node";
const {firstChild} = Parser.parse("[[a]]"),
	range = firstChild!.createRange();
range.selectNodeContents(firstChild!);
range.closest<LinkToken>("link") satisfies LinkToken | undefined;
```

JavaScript 示例：

```js
// closest (main)
var root = Parser.parse("abc"),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 2);
assert.strictEqual(range.closest("root"), root);
```

</details>

## querySelector

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**param**: `string` 选择器  
**returns**: [`Token | undefined`](./Token)  
获取 Range 内第一个符合选择器的节点。这是一个 TypeScript [泛型函数](https://www.typescriptlang.org/docs/handbook/2/generics.html)。

TypeScript 示例：

```typescript
import type {LinkToken} from "wikiparser-node";
const root = Parser.parse("[[a]]"),
	range = root.createRange();
range.selectNodeContents(root);
range.querySelector<LinkToken>("link") satisfies LinkToken | undefined;
```

JavaScript 示例：

```js
// querySelector (main)
var root = Parser.parse("[[a]]{{b}}"),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, "{{b}}");
range.selectNodeContents(root);
assert.strictEqual(range.querySelector("template"), lastChild);
```

</details>

## getElementByTypes

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**param**: `string` 使用`,`分隔的节点类型列表  
**returns**: [`Token | undefined`](./Token)  
获取 Range 内第一个符合指定类型的节点。这是一个 TypeScript [泛型函数](https://www.typescriptlang.org/docs/handbook/2/generics.html)。

TypeScript 示例：

```typescript
import type {LinkToken, TranscludeToken} from "wikiparser-node";
const root = Parser.parse("[[a]]{{b}}"),
	range = root.createRange();
range.selectNodeContents(root);
range.getElementByTypes<LinkToken | TranscludeToken>(
	"link, template",
) satisfies LinkToken | TranscludeToken | undefined;
```

JavaScript 示例：

```js
// getElementByTypes (main)
var root = Parser.parse("[[a]]{{b}}"),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, "{{b}}");
range.selectNodeContents(root);
assert.strictEqual(range.getElementByTypes("template"), lastChild);
```

</details>

## getElementById

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**param**: `string` 标签 id  
**returns**: [`Token | undefined`](./Token)  
获取 Range 内第一个符合 id 的节点。

```js
// getElementById (main)
var root = Parser.parse('[[a]]<b id="c">'),
	{lastChild} = root,
	range = root.createRange();
assert.equal(lastChild, '<b id="c">');
range.selectNodeContents(root);
assert.strictEqual(range.getElementById("c"), lastChild);
```

</details>

## querySelectorAll

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**param**: `string` 选择器  
**returns**: [`Token[]`](./Token)  
获取 Range 内所有符合选择器的节点。这是一个 TypeScript [泛型函数](https://www.typescriptlang.org/docs/handbook/2/generics.html)。

TypeScript 示例：

```typescript
import type {LinkToken} from "wikiparser-node";
const root = Parser.parse("[[a]][[b]]"),
	range = root.createRange();
range.selectNodeContents(root);
range.querySelectorAll<LinkToken>("link") satisfies LinkToken[];
```

JavaScript 示例：

```js
// querySelectorAll (main)
var root = Parser.parse("[[a]][[b]]"),
	{firstChild, lastChild} = root,
	range = root.createRange();
assert.equal(firstChild, "[[a]]");
assert.equal(lastChild, "[[b]]");
range.selectNodeContents(root);
assert.deepStrictEqual(
	range.querySelectorAll("link"),
	[firstChild, lastChild],
);
```

</details>

## getElementsByClassName

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**param**: `string` 类名  
**returns**: [`Token[]`](./Token)  
获取 Range 内所有符合类名的节点。

```js
// getElementsByClassName (main)
var root = Parser.parse('<b class="c">[[a]]<p class="c">'),
	{firstChild, lastChild} = root,
	range = root.createRange();
assert.equal(firstChild, '<b class="c">');
assert.equal(lastChild, '<p class="c">');
range.selectNodeContents(root);
assert.deepStrictEqual(
	range.getElementsByClassName("c"),
	[firstChild, firstChild.firstChild, lastChild, lastChild.firstChild],
);
```

</details>

## getElementsByTagName

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

**param**: `string` 标签名  
**returns**: [`Token[]`](./Token)  
获取 Range 内所有符合标签名的节点。这是一个 TypeScript [泛型函数](https://www.typescriptlang.org/docs/handbook/2/generics.html)。

TypeScript 示例：

```typescript
import type {HtmlToken} from "wikiparser-node";
const root = Parser.parse("<b></b>"),
	range = root.createRange();
range.selectNodeContents(root);
range.getElementsByTagName<HtmlToken>("b") satisfies HtmlToken[];
```

JavaScript 示例：

```js
// getElementsByTagName (main)
var root = Parser.parse("<b>[[a]]<b>"),
	{firstChild, lastChild} = root,
	range = root.createRange();
assert.equal(firstChild, "<b>");
assert.equal(lastChild, "<b>");
range.selectNodeContents(root);
assert.deepStrictEqual(
	range.getElementsByTagName("b"),
	[firstChild, lastChild],
);
```

</details>

## escape

<details>
	<summary>展开</summary>

*加入的版本：1.23.0*

转义 Range 内的节点。

```js
// escape (main)
var root = Parser.parse("=\n{|"),
	{firstChild, lastChild} = root,
	range = root.createRange();
assert.equal(firstChild, "=\n");
assert.equal(lastChild, "{|");
range.selectNodeContents(root);
range.escape();
assert.equal(root, "{{=}}\n{{{!}}");
```

</details>
