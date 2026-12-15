<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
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

- [简体中文](./AstRange)

# Introduction

Modeled after the [Range](https://developer.mozilla.org/en-US/docs/Web/API/Range) class, the properties and methods are also very similar to the Range class. The main difference is that the start and end points of AstRange must be consecutive child nodes of the same node.

All of the following properties and methods are not available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## startContainer

<details>
	<summary>Expand</summary>

**type**: [`AstNode`](./AstNode-%28EN%29)  
The container of the start point, read-only.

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
	<summary>Expand</summary>

**type**: `number`  
The position of the start point, read-only.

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
	<summary>Expand</summary>

**type**: [`AstNode`](./AstNode-%28EN%29)  
The container of the end point, read-only.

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
	<summary>Expand</summary>

**type**: `number`  
The position of the end point, read-only.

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
	<summary>Expand</summary>

**type**: `boolean`  
Whether the start and end points are coincident, read-only.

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
	<summary>Expand</summary>

**type**: [`AstNode`](./AstNode-%28EN%29)  
The closest common ancestor of the start and end points, read-only.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**type**: [`AstNode[]`](./AstNode-%28EN%29)  
The nodes contained in the Range, read-only.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**type**: [`AstNode | undefined`](./AstNode-%28EN%29)  
The first node in the Range, read-only.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**type**: [`AstNode | undefined`](./AstNode-%28EN%29)  
The last node in the Range, read-only.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**type**: [`Token[]`](./Token-%28EN%29)  
The tokens contained in the Range, read-only.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**type**: [`Token | undefined`](./Token-%28EN%29)  
The first token in the Range, read-only.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**type**: [`Token | undefined`](./Token-%28EN%29)  
The last token in the Range, read-only.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**type**: `number`  
Number of tokens in the Range, read-only.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**type**: `number`  
Number of lines in the Range, read-only.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**type**: `number`  
Number of columns in the last line of the Range, read-only.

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
	<summary>Expand</summary>

*version added: 2.2.1*

Destroy the instance.

</details>

## setStart

<details>
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Container of the start point  
**param**: `number` Position of the start point  
Set the start point.

</details>

## setEnd

<details>
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Container of the end point  
**param**: `number` Position of the end point  
Set the end point.

</details>

## setStartAfter

<details>
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Node  
Set the start point after the node.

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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Node  
Set the end point after the node.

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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Node  
Set the start point before the node.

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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Node  
Set the end point before the node.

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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Node  
Set the Range to contain the entire contents of the node.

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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Node  
Set the Range to contain the entire node.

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
	<summary>Expand</summary>

**param**: `boolean` Whether to collapse to the start point  
Collapse the Range to the start or end point.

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
	<summary>Expand</summary>

*version added: 2.4.0*

**returns**: `number`  
Get the absolute position of the start point.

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
	<summary>Expand</summary>

*version added: 2.4.0*

**returns**: `{top: number, left: number}`  
Get the row and column position of the start point.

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
	<summary>Expand</summary>

*version added: 2.4.0*

**returns**: `number`  
Get the absolute position of the end point.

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
	<summary>Expand</summary>

*version added: 2.4.0*

**returns**: `{top: number, left: number}`  
Get the row and column position of the end point.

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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Container of the point  
**param**: `number` Position of the point  
**returns**: `-1 | 0 | 1`  
Compare the position of the point with the Range.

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
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Container of the point  
**param**: `number` Position of the point  
**returns**: `boolean`  
Whether the point is in the Range.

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
	<summary>Expand</summary>

**returns**: `AstRange`  
Clone the AstRange object.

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
	<summary>Expand</summary>

Clear the Range.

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
	<summary>Expand</summary>

Delete the contents of the Range.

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
	<summary>Expand</summary>

*version added: 1.23.0*

An alias for [`deleteContents`](#deletecontents).

</details>

## getBoundingClientRect

<details>
	<summary>Expand</summary>

**returns**: `{top: number, left: number, height: number, left: number}`  
Get the row and column position and size of the Range.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**returns**: `{top: number, left: number, height: number, left: number}[]`  
Get the row and column positions and sizes of the nodes in the Range.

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
	<summary>Expand</summary>

**param**: `AstNode | string` Node or text to insert  
**param**: `boolean` Whether to insert after the Range, default is to insert before  
Insert a node or text before or after the Range.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**param**: `AstNode | string` Nodes or texts to insert  
Insert nodes or texts before the Range.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**param**: `AstNode | string` Nodes or texts to insert  
Insert nodes or texts after the Range.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**param**: `AstNode | string` New nodes or texts  
Replace the Range with nodes or texts.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**param**: `AstNode | string` Nodes or texts  
Append nodes or texts to the end of the Range.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**param**: `AstNode | string` Nodes or texts  
Prepend nodes or texts to the start of the Range.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**param**: `AstNode` Child node to remove  
Remove a child node from the Range.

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
	<summary>Expand</summary>

**returns**: [`AstNode[]`](./AstNode-%28EN%29)  
Get all the nodes in the Range.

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
	<summary>Expand</summary>

**returns**: [`AstNode[]`](./AstNode-%28EN%29)  
Clone all the nodes in the Range.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**returns**: `AstNode`  
Get the root node of the Range.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**param**: `string` Selector  
**returns**: [`Token | undefined`](./Token-%28EN%29)  
Get the closest ancestor token of the Range that matches the selector. This is a TypeScript [generic function](https://www.typescriptlang.org/docs/handbook/2/generics.html).

TypeScript example:

```typescript
import type {LinkToken} from "wikiparser-node";
const {firstChild} = Parser.parse("[[a]]"),
	range = firstChild!.createRange();
range.selectNodeContents(firstChild!);
range.closest<LinkToken>("link") satisfies LinkToken | undefined;
```

JavaScript example:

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
	<summary>Expand</summary>

*version added: 1.23.0*

**param**: `string` Selector  
**returns**: [`Token | undefined`](./Token-%28EN%29)  
Get the first token in the Range that matches the selector. This is a TypeScript [generic function](https://www.typescriptlang.org/docs/handbook/2/generics.html).

TypeScript example:

```typescript
import type {LinkToken} from "wikiparser-node";
const root = Parser.parse("[[a]]"),
	range = root.createRange();
range.selectNodeContents(root);
range.querySelector<LinkToken>("link") satisfies LinkToken | undefined;
```

JavaScript example:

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
	<summary>Expand</summary>

*version added: 1.23.0*

**param**: `string` Comma-separated list of element types  
**returns**: [`Token | undefined`](./Token-%28EN%29)  
Get the first token in the Range that matches one of the specified element types. This is a TypeScript [generic function](https://www.typescriptlang.org/docs/handbook/2/generics.html).

TypeScript example:

```typescript
import type {LinkToken, TranscludeToken} from "wikiparser-node";
const root = Parser.parse("[[a]]{{b}}"),
	range = root.createRange();
range.selectNodeContents(root);
range.getElementByTypes<LinkToken | TranscludeToken>(
	"link, template",
) satisfies LinkToken | TranscludeToken | undefined;
```

JavaScript example:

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
	<summary>Expand</summary>

*version added: 1.23.0*

**param**: `string` Tag id  
**returns**: [`Token | undefined`](./Token-%28EN%29)  
Get the first token in the Range that matches the id.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**param**: `string` Selector  
**returns**: [`Token[]`](./Token-%28EN%29)  
Get all tokens in the Range that match the selector. This is a TypeScript [generic function](https://www.typescriptlang.org/docs/handbook/2/generics.html).

TypeScript example:

```typescript
import type {LinkToken} from "wikiparser-node";
const root = Parser.parse("[[a]][[b]]"),
	range = root.createRange();
range.selectNodeContents(root);
range.querySelectorAll<LinkToken>("link") satisfies LinkToken[];
```

JavaScript example:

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
	<summary>Expand</summary>

*version added: 1.23.0*

**param**: `string` Class name  
**returns**: [`Token[]`](./Token-%28EN%29)  
Get all tokens in the Range that match the class name.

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
	<summary>Expand</summary>

*version added: 1.23.0*

**param**: `string` Tag name  
**returns**: [`Token[]`](./Token-%28EN%29)  
Get all tokens in the Range that match the tag name. This is a TypeScript [generic function](https://www.typescriptlang.org/docs/handbook/2/generics.html).

TypeScript example:

```typescript
import type {HtmlToken} from "wikiparser-node";
const root = Parser.parse("<b></b>"),
	range = root.createRange();
range.selectNodeContents(root);
range.getElementsByTagName<HtmlToken>("b") satisfies HtmlToken[];
```

JavaScript example:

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
	<summary>Expand</summary>

*version added: 1.23.0*

Escape the nodes in the Range.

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
