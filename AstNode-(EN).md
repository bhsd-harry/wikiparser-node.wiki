<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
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

# Other Languages

- [简体中文](./AstNode)

# Introduction

AstNode is the base class for all [text nodes](./AstText-%28EN%29) and other [nodes](./AstElement-%28EN%29), modeled after the [Node](https://developer.mozilla.org/en-US/docs/Web/API/Node) class, with properties and methods very similar to the Node class.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## childNodes

<details>
	<summary>✅ Expand</summary>

**type**: `AstNode[]`  
An array of all child nodes, read-only.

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
	<summary>✅ Expand</summary>

**type**: `AstNode`  
First child node, read-only.
</details>

## lastChild

<details>
	<summary>✅ Expand</summary>

**type**: `AstNode`  
Last child node, read-only.
</details>

## parentNode

<details>
	<summary>✅ Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
Parent node, read-only.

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
	<summary>✅ Expand</summary>

**type**: `AstNode`  
Next sibling node, read-only.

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
	<summary>✅ Expand</summary>

**type**: `AstNode`  
Previous sibling node, read-only.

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
	<summary>✅ Expand</summary>

**type**: `number`  
Number of rows, read-only.

```js
// offsetHeight
var root = Parser.parse('a\nb');
assert.strictEqual(root.offsetHeight, 2);
```

</details>

## offsetWidth

<details>
	<summary>✅ Expand</summary>

**type**: `number`  
Number of columns in the last row, read-only.

```js
// offsetWidth
var root = Parser.parse('a\nb');
assert.strictEqual(root.offsetWidth, 1);
```

</details>

## nextElementSibling

<details>
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
Next non-text sibling node, read-only.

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
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
Previous non-text sibling node, read-only.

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
	<summary>Expand</summary>

**type**: `boolean`  
Whether the node has a root node, read-only.

```js
// isConnected
var {firstChild} = Parser.parse('a');
assert(firstChild.isConnected);
firstChild.remove();
assert(!firstChild.isConnected);
```

</details>

## eof

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether there are other nodes (excluding descendants) behind, read-only.

```js
// eof
var {firstChild, lastChild} = Parser.parse('a[[b]]');
assert.equal(firstChild, 'a');
assert.equal(lastChild, '[[b]]');
assert(!firstChild.eof);
assert(lastChild.eof);
```

</details>

## offsetTop

<details>
	<summary>Expand</summary>

**type**: `number`  
Row number relative to the parent container (starting from `0`), read-only.

```js
// offsetTop
var {lastChild} = Parser.parse('a\n[[b]]');
assert.equal(lastChild, '[[b]]');
assert.strictEqual(lastChild.offsetTop, 1);
```

</details>

## offsetLeft

<details>
	<summary>Expand</summary>

**type**: `number`  
Column number relative to the parent container (starting from `0`), read-only.

```js
// offsetLeft
var {lastChild} = Parser.parse('a[[b]]');
assert.equal(lastChild, '[[b]]');
assert.strictEqual(lastChild.offsetLeft, 1);
```

</details>

## style

<details>
	<summary>Expand</summary>

**type**: `{top: number, left: number, height: number, width: number, padding: number}`  
Position, size and padding, read-only.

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
	<summary>✅ Expand</summary>

**returns**: [`Token`](./Token-%28EN%29)  
Get the root node.

```js
// getRootNode
var root = Parser.parse('a'),
    {firstChild} = root;
assert.strictEqual(firstChild.getRootNode(), root);
```

</details>

## posFromIndex

<details>
	<summary>✅ Expand</summary>

**param**: `number` Character position  
**returns**: `{top: number, left: number}`  
Converts the character position to row and column numbers.

```js
// posFromIndex
var root = Parser.parse('a\nb');
assert.deepStrictEqual(root.posFromIndex(3), {top: 1, left: 1});
assert.strictEqual(root.posFromIndex(4), undefined);
```

</details>

## getRelativeIndex

<details>
	<summary>✅ Expand</summary>

**returns**: `number`  
Get the character position relative to the parent node.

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
	<summary>✅ Expand</summary>

**returns**: `number`  
Get the absolute character position of the current node.

```js
// getAbsoluteIndex
var {lastChild: {lastChild}} = Parser.parse('a[[b]]');
assert.equal(lastChild, 'b');
assert.strictEqual(lastChild.getAbsoluteIndex(), 3);
```

</details>

## isEqualNode

<details>
	<summary>Expand</summary>

**param**: `AstNode` Node to compare  
**returns**: `boolean`  
Whether the node is identical to the other node.

```js
// isEqualNode
var a = Parser.parse('[[a]]'),
    b = Parser.parse('[[a]]');
assert(a.isEqualNode(b));
```

</details>

## after

<details>
	<summary>Expand</summary>

**param**: `AstNode | string` Nodes to insert  
Inserts sibling nodes in the back.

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
	<summary>Expand</summary>

**param**: `AstNode | string` Nodes to insert  
Inserts sibling nodes in the front.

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
	<summary>Expand</summary>

Remove the current node.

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
	<summary>Expand</summary>

**param**: `AstNode | string` Nodes to insert  
Replaces the current node with new nodes.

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
	<summary>Expand</summary>

**param**: `AstNode` Node to compare  
Whether the node is the same as or an ancestor of the other node.

```js
// contains
var root = Parser.parse('a'),
    {firstChild} = root;
assert(root.contains(root));
assert(root.contains(firstChild));
assert(!firstChild.contains(root));
```

</details>

## addEventListener

<details>
	<summary>Expand</summary>

**param**: `string | string[]` type of event  
**param**: `Function` listener  
**param**: `{once?: boolean}` options  
Add event listeners. Used in conjunction with the [`dispatchEvent`](#dispatchevent) method.
</details>

## removeEventListener

<details>
	<summary>Expand</summary>

**param**: `string | string[]` type of event  
**param**: `Function` listener  
Remove event listeners.
</details>

## removeAllEventListener

<details>
	<summary>Expand</summary>

**param**: `string | string[]` type of event  
Remove all listeners for the event.
</details>

## listEventListeners

<details>
	<summary>Expand</summary>

**param**: `string` type of event  
List event listeners.

```js
// listEventListeners
var {firstChild} = Parser.parse('[[a]]'),
	listeners = firstChild.listEventListeners('remove');
assert.strictEqual(listeners.length, 1);
assert.strictEqual(listeners[0].name, 'linkListener'); // predefined listener in the Parser
```

</details>

## dispatchEvent

<details>
	<summary>Expand</summary>

**param**: `Event` event object  
**param**: `any` event data  
Trigger an event.
</details>

## getAncestors

<details>
	<summary>Expand</summary>

**returns**: `Token[]`  
Get all ancestor nodes (from bottom to top).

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
	<summary>Expand</summary>

**param**: `AstNode`  
**returns**: `number`  
Compare the position of the current node with another node.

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
	<summary>Expand</summary>

**param**: `number` row number  
**param**: `number` column number  
**returns**: `number`  
Converts row and column numbers to character position.

```js
// indexFromPos
var root = Parser.parse('a\nb');
assert.strictEqual(root.indexFromPos(1, 1), 3);
assert.strictEqual(root.indexFromPos(2, 0), undefined);
```

</details>

## getBoundingClientRect

<details>
	<summary>Expand</summary>

**returns**: `{top: number, left: number, height: number, width: number}`  
Get the row and column position and size of the current node.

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
