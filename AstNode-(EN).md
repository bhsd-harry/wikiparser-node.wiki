<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [bold](#bold)
	- [childNodes ✅](#childnodes)
	- [eof](#eof)
	- [firstChild ✅](#firstchild)
	- [isConnected](#isconnected)
	- [italic](#italic)
	- [lastChild ✅](#lastchild)
	- [nextElementSibling](#nextelementsibling)
	- [nextSibling ✅](#nextsibling)
	- [offsetHeight ✅](#offsetheight)
	- [offsetLeft](#offsetleft)
	- [offsetTop](#offsettop)
	- [offsetWidth ✅](#offsetwidth)
	- [parentNode ✅](#parentnode)
	- [previousElementSibling](#previouselementsibling)
	- [previousSibling ✅](#previoussibling)
	- [style](#style)
- [Methods](#methods)
	- [addEventListener](#addeventlistener)
	- [after](#after)
	- [before](#before)
	- [compareDocumentPosition](#comparedocumentposition)
	- [contains](#contains)
	- [destroy](#destroy)
	- [dispatchEvent](#dispatchevent)
	- [getAbsoluteIndex ✅](#getabsoluteindex)
	- [getAncestors](#getancestors)
	- [getBoundingClientRect ✅](#getboundingclientrect)
	- [getFont](#getfont)
	- [getLine](#getline)
	- [getLines ✅](#getlines)
	- [getNextVisibleSibling](#getnextvisiblesibling)
	- [getPreviousVisibleSibling](#getpreviousvisiblesibling)
	- [getRelativeIndex ✅](#getrelativeindex)
	- [getRootNode ✅](#getrootnode)
	- [indexFromPos ✅](#indexfrompos)
	- [is ✅](#is)
	- [isEqualNode](#isequalnode)
	- [listEventListeners](#listeventlisteners)
	- [posFromIndex ✅](#posfromindex)
	- [remove](#remove)
	- [removeAllEventListeners](#removealleventlisteners)
	- [removeEventListener](#removeeventlistener)
	- [replaceWith](#replacewith)

</details>

# Other Languages

- [简体中文](./AstNode)

# Introduction

AstNode is the parent class of all [text nodes](./AstText-%28EN%29) and other [nodes](./AstElement-%28EN%29), modeled after the [Node](https://developer.mozilla.org/en-US/docs/Web/API/Node) class, with properties and methods very similar to the Node class.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## bold

<details>
	<summary>Expand</summary>

*version added: 1.8.0*

**type**: `boolean`  
Whether it is bold.

```js
// bold (main)
var {lastChild} = Parser.parse("'''a\nc[[d]]"),
	{previousSibling} = lastChild,
	firstChild;
assert.equal(lastChild, "[[d]]");
assert.equal(previousSibling, "a\nc");
assert.ok(!lastChild.bold);
assert.ok(previousSibling.bold);
({lastChild} = Parser.parse("<b>'''<b></b></b>x"));
assert.equal(lastChild, "x");
assert.ok(!lastChild.bold);
({lastChild} = Parser.parse("'''[//a b'''c]d"));
({previousSibling: {lastChild: {firstChild}}} = lastChild);
assert.equal(lastChild, "d");
assert.equal(firstChild, "b");
assert.ok(!lastChild.bold);
assert.ok(firstChild.bold);
```

</details>

## childNodes

<details>
	<summary>✅ Expand</summary>

**type**: `AstNode[]`  
An array of all child nodes, read-only.

```js
// childNodes
var root = Parser.parse("[[a]]b"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "[[a]]");
assert.equal(lastChild, "b");
assert.deepStrictEqual(root.childNodes, [firstChild, lastChild]);
assert.deepStrictEqual(lastChild.childNodes, []);
```

</details>

## eof

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether there are other nodes (excluding descendants) behind, read-only.

```js
// eof (main)
var root = Parser.parse("a[[b]]\n"),
	{firstChild, firstElementChild} = root,
	{lastChild} = firstElementChild;
assert.equal(firstChild, "a");
assert.equal(firstElementChild, "[[b]]");
assert.equal(lastChild, "b");
assert.ok(root.eof);
assert.ok(!firstChild.eof);
assert.ok(firstElementChild.eof); // trailing whitespace is ignored
assert.ok(lastChild.eof);
```

</details>

## firstChild

<details>
	<summary>✅ Expand</summary>

**type**: `AstNode`  
First child node, read-only.

```js
// firstChild
var root = Parser.parse("a"),
	{firstChild} = root;
assert.equal(firstChild, "a");
assert.strictEqual(firstChild.firstChild, undefined);
```

</details>

## isConnected

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether the node has a root node, read-only.

```js
// isConnected (main)
var root = Parser.parse("a"),
	{firstChild} = root;
assert.ok(root.isConnected);
assert.ok(firstChild.isConnected);
firstChild.remove();
assert.ok(!firstChild.isConnected);
root.append(firstChild);
assert.ok(firstChild.isConnected);
```

</details>

## italic

<details>
	<summary>Expand</summary>

*version added: 1.8.0*

**type**: `boolean`  
Whether it is italic.

```js
// italic (main)
var {lastChild} = Parser.parse("''a\nc[[d]]"),
	{previousSibling} = lastChild,
	firstChild;
assert.equal(lastChild, "[[d]]");
assert.equal(previousSibling, "a\nc");
assert.ok(!lastChild.italic);
assert.ok(previousSibling.italic);
({lastChild} = Parser.parse("<i>''<i></i></i>x"));
assert.equal(lastChild, "x");
assert.ok(!lastChild.italic);
({lastChild} = Parser.parse("''[//a b''c]d"));
({previousSibling: {lastChild: {firstChild}}} = lastChild);
assert.equal(lastChild, "d");
assert.equal(firstChild, "b");
assert.ok(!lastChild.italic);
assert.ok(firstChild.italic);
```

</details>

## lastChild

<details>
	<summary>✅ Expand</summary>

**type**: `AstNode`  
Last child node, read-only.

```js
// lastChild
var root = Parser.parse("a"),
	{lastChild} = root;
assert.equal(lastChild, "a");
assert.strictEqual(lastChild.lastChild, undefined);
```

</details>

## nextElementSibling

<details>
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
Next non-text sibling node, read-only.

```js
// nextElementSibling (main)
var {childNodes: [a, b, c]} = Parser.parse("[[a]]b{{c}}");
assert.equal(a, "[[a]]");
assert.equal(b, "b");
assert.equal(c, "{{c}}");
assert.strictEqual(a.nextElementSibling, c);
assert.strictEqual(b.nextElementSibling, c);
assert.strictEqual(c.nextElementSibling, undefined);
```

</details>

## nextSibling

<details>
	<summary>✅ Expand</summary>

**type**: `AstNode`  
Next sibling node, read-only.

```js
// nextSibling
var {firstChild, lastChild} = Parser.parse("[[a]]b");
assert.equal(firstChild, "[[a]]");
assert.equal(lastChild, "b");
assert.strictEqual(firstChild.nextSibling, lastChild);
assert.strictEqual(lastChild.nextSibling, undefined);
```

</details>

## offsetHeight

<details>
	<summary>✅ Expand</summary>

**type**: `number`  
Number of rows, read-only.

```js
// offsetHeight
var root = Parser.parse("a\nb");
assert.strictEqual(root.offsetHeight, 2);
```

</details>

## offsetLeft

<details>
	<summary>Expand</summary>

**type**: `number`  
Column number relative to the parent container (starting from `0`), read-only.

```js
// offsetLeft (main)
var root = Parser.parse("[[a]]\nb"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "[[a]]");
assert.strictEqual(root.offsetLeft, 0);
assert.strictEqual(firstChild.offsetLeft, 0);
assert.strictEqual(lastChild.offsetLeft, 5);
```

</details>

## offsetTop

<details>
	<summary>Expand</summary>

**type**: `number`  
Row number relative to the parent container (starting from `0`), read-only.

```js
// offsetTop (main)
var root = Parser.parse("a\n[[b]]"),
	{firstChild, lastChild} = root;
assert.equal(lastChild, "[[b]]");
assert.strictEqual(root.offsetTop, 0);
assert.strictEqual(firstChild.offsetTop, 0);
assert.strictEqual(lastChild.offsetTop, 1);
```

</details>

## offsetWidth

<details>
	<summary>✅ Expand</summary>

**type**: `number`  
Number of columns in the last row, read-only.

```js
// offsetWidth
var root = Parser.parse("ab\nc");
assert.strictEqual(root.offsetWidth, 1);
```

</details>

## parentNode

<details>
	<summary>✅ Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
Parent node, read-only.

```js
// parentNode
var root = Parser.parse("a"),
	{firstChild} = root;
assert.equal(firstChild, "a");
assert.strictEqual(firstChild.parentNode, root);
assert.strictEqual(root.parentNode, undefined);
```

</details>

## previousElementSibling

<details>
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
Previous non-text sibling node, read-only.

```js
// previousElementSibling (main)
var {childNodes: [a, b, c]} = Parser.parse("[[a]]b{{c}}");
assert.equal(a, "[[a]]");
assert.equal(b, "b");
assert.equal(c, "{{c}}");
assert.strictEqual(c.previousElementSibling, a);
assert.strictEqual(b.previousElementSibling, a);
assert.strictEqual(a.previousElementSibling, undefined);
```

</details>

## previousSibling

<details>
	<summary>✅ Expand</summary>

**type**: `AstNode`  
Previous sibling node, read-only.

```js
// previousSibling
var {firstChild, lastChild} = Parser.parse("[[a]]b");
assert.equal(firstChild, "[[a]]");
assert.equal(lastChild, "b");
assert.strictEqual(lastChild.previousSibling, firstChild);
assert.strictEqual(firstChild.previousSibling, undefined);
```

</details>

## style

<details>
	<summary>Expand</summary>

**type**: `{top: number, left: number, height: number, width: number, padding: number}`  
Position, size and padding, read-only.

```js
// style (main)
var root = Parser.parse("a\n[[b]]"),
	{firstChild, lastChild} = root;
assert.equal(lastChild, "[[b]]");
assert.deepStrictEqual(root.style, {
	top: 0,
	left: 0,
	height: 2,
	width: 5,
	padding: 0,
});
assert.deepStrictEqual(firstChild.style, {
	top: 0,
	left: 0,
	height: 2,
	width: 0,
	padding: 0,
});
assert.deepStrictEqual(lastChild.style, {
	top: 1,
	left: 0,
	height: 1,
	width: 5,
	padding: 2, // `[[`
});
```

</details>

# Methods

## addEventListener

<details>
	<summary>Expand</summary>

**param**: `string | string[]` type of event  
**param**: `Function` listener  
**param**: `{once?: boolean}` options  
Add event listeners. Used in conjunction with the [`dispatchEvent`](#dispatchevent) method.

```js
// addEventListener (main)
var root = Parser.parse(""),
	counter = 0;
var listener = (_, data) => {
	counter += data;
};
root.addEventListener("x", listener);
root.addEventListener("y", listener, {once: true});
root.dispatchEvent(new Event("x"), 1);
assert.strictEqual(counter, 1);
root.dispatchEvent(new Event("x"), 2);
assert.strictEqual(counter, 3);
root.dispatchEvent(new Event("y"), 3);
assert.strictEqual(counter, 6);
root.dispatchEvent(new Event("y"), 4);
assert.strictEqual(counter, 6);
```

</details>

## after

<details>
	<summary>Expand</summary>

**param**: `AstNode | string` Nodes to insert  
Inserts sibling nodes in the back.

```js
// after (main)
var root = Parser.parse("a"),
	{firstChild} = root;
firstChild.after("b", "c");
assert.equal(root, "abc");
```

</details>

## before

<details>
	<summary>Expand</summary>

**param**: `AstNode | string` Nodes to insert  
Inserts sibling nodes in the front.

```js
// before (main)
var root = Parser.parse("a"),
	{firstChild} = root;
firstChild.before("b", "c");
assert.equal(root, "bca");
```

</details>

## compareDocumentPosition

<details>
	<summary>Expand</summary>

**param**: `AstNode` Node to compare  
**returns**: `number`  
Compare the position of the current node with another node.

```js
// compareDocumentPosition (main)
var root = Parser.parse("[[a]]b"),
	{firstElementChild, lastChild} = root,
	{firstChild} = firstElementChild;
assert.equal(firstElementChild, "[[a]]");
assert.equal(firstChild, "a");
assert.strictEqual(root.compareDocumentPosition(root), 0);
assert.ok(root.compareDocumentPosition(firstChild) < 0);
assert.ok(firstChild.compareDocumentPosition(root) > 0);
assert.ok(firstElementChild.compareDocumentPosition(lastChild) < 0);
assert.ok(lastChild.compareDocumentPosition(firstElementChild) > 0);
assert.ok(firstChild.compareDocumentPosition(lastChild) < 0);
assert.ok(lastChild.compareDocumentPosition(firstChild) > 0);
```

</details>

## contains

<details>
	<summary>Expand</summary>

**param**: `AstNode` Node to compare  
Whether the node is the same as or an ancestor of the other node.

```js
// contains (main)
var root = Parser.parse("a"),
	{firstChild} = root;
assert.ok(root.contains(root));
assert.ok(root.contains(firstChild));
assert.ok(!firstChild.contains(root));
```

</details>

## destroy

<details>
	<summary>Expand</summary>

Destroy the node. Will destroy all ancestor nodes in a chain, so please use the [`remove`](#remove) method to detach from the parent node before using it.

```js
// destroy (main)
var root = Parser.parse("[[a]]"),
	{firstChild} = root;
root.destroy();
assert.strictEqual(firstChild.parentNode, undefined);
assert.strictEqual(root.firstChild, undefined);
```

</details>

## dispatchEvent

<details>
	<summary>Expand</summary>

**param**: `Event` event object  
**param**: `any` event data  
Trigger an event.

```js
// dispatchEvent (main)
var root = Parser.parse("a"),
	{firstChild} = root,
	record = "";
var listener = ({target, currentTarget, prevTarget}) => {
	record += `${target.type} ${currentTarget.type} ${prevTarget?.type}\n`;
};
root.addEventListener("x", listener);
firstChild.addEventListener("x", listener, {once: true});
firstChild.dispatchEvent(new Event("x"));
assert.strictEqual(record, "text text undefined\n");
firstChild.dispatchEvent(new Event("x", {bubbles: true}));
assert.strictEqual(record, "text text undefined\ntext root text\n");
firstChild.dispatchEvent(new Event("x", {bubbles: true}));
assert.strictEqual(
	record,
	"text text undefined\ntext root text\ntext root text\n",
);
```

</details>

## getAbsoluteIndex

<details>
	<summary>✅ Expand</summary>

**returns**: `number`  
Get the absolute character position of the current node.

```js
// getAbsoluteIndex
var root = Parser.parse("a[[b]]"),
	{lastChild} = root,
	{firstChild} = lastChild;
assert.equal(lastChild, "[[b]]");
assert.equal(firstChild, "b");
assert.strictEqual(root.getAbsoluteIndex(), 0);
assert.strictEqual(lastChild.getAbsoluteIndex(), 1);
assert.strictEqual(firstChild.getAbsoluteIndex(), 3);
```

</details>

## getAncestors

<details>
	<summary>Expand</summary>

**returns**: [`Token[]`](./Token-%28EN%29)  
Get all ancestor nodes (from bottom to top).

```js
// getAncestors (main)
var root = Parser.parse("[[a]]"),
	{firstChild} = root,
	{lastChild} = firstChild;
assert.equal(firstChild, "[[a]]");
assert.equal(lastChild, "a");
assert.deepStrictEqual(root.getAncestors(), []);
assert.deepStrictEqual(firstChild.getAncestors(), [root]);
assert.deepStrictEqual(lastChild.getAncestors(), [firstChild, root]);
```

</details>

## getBoundingClientRect

<details>
	<summary>✅ Expand</summary>

**returns**: `{top: number, left: number, height: number, width: number}`  
Get the row and column position and size of the current node.

```js
// getBoundingClientRect
var root = Parser.parse("a\n[[b]]"),
	{firstChild, lastChild} = root;
assert.equal(lastChild, "[[b]]");
assert.deepStrictEqual(root.getBoundingClientRect(), {
	top: 0,
	left: 0,
	height: 2,
	width: 5,
});
assert.deepStrictEqual(firstChild.getBoundingClientRect(), {
	top: 0,
	left: 0,
	height: 2,
	width: 0,
});
assert.deepStrictEqual(lastChild.getBoundingClientRect(), {
	top: 1,
	left: 0,
	height: 1,
	width: 5,
});
```

</details>

## getFont

<details>
	<summary>Expand</summary>

*version added: 2.4.0*

**return**: `{bold: boolean, italic: boolean}`  
Get font style.

```js
// getFont (main)
var {lastChild} = Parser.parse("'''''a'''{{b}}\nc[[d]]"),
	{previousSibling, previousElementSibling: {firstChild}} = lastChild;
assert.equal(lastChild, "[[d]]");
assert.equal(previousSibling, "\nc");
assert.equal(firstChild, "b");
assert.deepStrictEqual(lastChild.getFont(), {
	italic: false,
	bold: false,
});
assert.deepStrictEqual(previousSibling.getFont(), {
	italic: true,
	bold: false,
});
assert.deepStrictEqual(firstChild.getFont(), {
	italic: false,
	bold: false,
});
({lastChild} = Parser.parse("<i>'''''<b></b></i>x"));
assert.equal(lastChild, "x");
assert.deepStrictEqual(lastChild.getFont(), {
	italic: false,
	bold: true,
});
({lastChild} = Parser.parse("'''''[//a b''c]d"));
({previousSibling: {lastChild: {firstChild}}} = lastChild);
assert.equal(lastChild, "d");
assert.equal(firstChild, "b");
assert.deepStrictEqual(lastChild.getFont(), {
	italic: false,
	bold: true,
});
assert.deepStrictEqual(firstChild.getFont(), {
	italic: true,
	bold: true,
});
```

</details>

## getLine

<details>
	<summary>Expand</summary>

**param**: `number` Line number  
**returns**: `string`  
Extract the source text of a line.

```js
// getLine (main)
assert.strictEqual(Parser.parse("a\nb").getLine(0), "a");
assert.strictEqual(Parser.parse("a\nb").getLine(2), undefined);
```

</details>

## getLines

<details>
	<summary>✅ Expand</summary>

*version added: 1.16.3*

**returns**: `[string, number, number]`  
Extract the source text, the start and end positions of each line.

```js
// getLines
assert.deepStrictEqual(
	Parser.parse("a\nb").getLines(),
	[
		["a", 0, 1],
		["b", 2, 3],
	],
);
```

</details>

## getNextVisibleSibling

<details>
	<summary>Expand</summary>

*version added: 2.4.0*

**returns**: `AstNode`  
Search next visible sibling node.

```js
// getNextVisibleSibling (main)
var {firstChild, lastChild} = Parser.parse("[[a]]<!--b--><noinclude>c");
assert.equal(firstChild, "[[a]]");
assert.equal(lastChild, "c");
assert.strictEqual(firstChild.getNextVisibleSibling(), lastChild);
```

</details>

## getPreviousVisibleSibling

<details>
	<summary>Expand</summary>

*version added: 2.4.0*

**returns**: `AstNode`  
Search previous visible sibling node.

```js
// getPreviousVisibleSibling (main)
var {firstChild, lastChild} = Parser.parse("a<!--b--><noinclude>{{c}}");
assert.equal(firstChild, "a");
assert.equal(lastChild, "{{c}}");
assert.strictEqual(lastChild.getPreviousVisibleSibling(), firstChild);
```

</details>

## getRelativeIndex

<details>
	<summary>✅ Expand</summary>

**param**: `number` the index of the child node, optional  
**returns**: `number`  
Get the character position of a child node (or itself) relative to the parent node.

```js
// getRelativeIndex
var root = Parser.parse("a[[b]]"),
	{lastChild} = root,
	{firstChild} = lastChild;
assert.equal(lastChild, "[[b]]");
assert.equal(firstChild, "b");
assert.strictEqual(root.getRelativeIndex(), 0);
assert.strictEqual(root.getRelativeIndex(0), 0);
assert.strictEqual(root.getRelativeIndex(1), 1);
assert.strictEqual(root.getRelativeIndex(2), 6);
assert.strictEqual(root.getRelativeIndex(-1), 1);
assert.strictEqual(root.getRelativeIndex(-2), 0);
assert.strictEqual(lastChild.getRelativeIndex(), 1);
assert.strictEqual(lastChild.getRelativeIndex(0), 2);
// 插入新的子节点必须使用`|`作为分隔符
assert.strictEqual(lastChild.getRelativeIndex(1), 4);
assert.strictEqual(firstChild.getRelativeIndex(), 2);
assert.strictEqual(firstChild.getRelativeIndex(0), 0);
```

</details>

## getRootNode

<details>
	<summary>✅ Expand</summary>

**returns**: [`Token`](./Token-%28EN%29)  
Get the root node.

```js
// getRootNode
var root = Parser.parse("[[a]]"),
	{firstChild: {firstChild}} = root;
assert.equal(firstChild, "a");
assert.strictEqual(firstChild.getRootNode(), root);
assert.strictEqual(root.getRootNode(), root);
```

</details>

## indexFromPos

<details>
	<summary>✅ Expand</summary>

**param**: `number` row number  
**param**: `number` column number  
**returns**: `number`  
Converts row and column numbers to character position.

```js
// indexFromPos
var root = Parser.parse("a\nb");
assert.strictEqual(root.indexFromPos(0, 0), 0);
assert.strictEqual(root.indexFromPos(0, 1), 1);
assert.strictEqual(root.indexFromPos(1, 0), 2);
assert.strictEqual(root.indexFromPos(1, 1), 3);
assert.strictEqual(root.indexFromPos(2, 0), undefined);
assert.strictEqual(root.indexFromPos(-1, 0), undefined);
assert.strictEqual(root.indexFromPos(0, -1), undefined);
assert.strictEqual(root.indexFromPos(0, 2), undefined);
```

</details>

## is

<details>
	<summary>✅ Expand</summary>

*version added: 1.10.0*

**param**: `string` Node type  
**returns**: `boolean`  
Check if the node is of a certain type. This is a TypeScript [type predicate](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates).

TypeScript example:

```typescript
import type {LinkToken} from "wikiparser-node";
const {firstChild} = Parser.parse("[[a]]");
if (firstChild!.is<LinkToken>("link")) {
	firstChild satisfies LinkToken;
}
```

JavaScript example:

```js
// is
var root = Parser.parse("a");
assert.ok(root.is("root"));
assert.ok(!root.firstChild.is("link"));
```

</details>

## isEqualNode

<details>
	<summary>Expand</summary>

**param**: `AstNode` Node to compare  
**returns**: `boolean`  
Whether the node is identical to the other node.

```js
// isEqualNode (main)
var a = Parser.parse("[[a]]"),
	b = Parser.parse("[[a]]").firstChild,
	c = Parser.parse("[[ a]]").firstChild,
	d = a.firstChild,
	e = Parser.parse("<!--[[a]]-->").firstChild.firstChild,
	f = Parser.parse("[[a]]", true).firstChild;
assert.equal(d, "[[a]]");
assert.equal(e, "[[a]]");
assert.ok(!d.isEqualNode(a));
assert.ok(d.isEqualNode(b));
assert.ok(!d.isEqualNode(c));
assert.ok(!d.isEqualNode(e));
assert.ok(d.isEqualNode(f));
```

</details>

## listEventListeners

<details>
	<summary>Expand</summary>

**param**: `string` type of event  
List event listeners.

```js
// listEventListeners (main)
var {firstChild} = Parser.parse("[[a]]"),
	listeners = firstChild.listEventListeners("remove"),
	f = () => {};
assert.strictEqual(listeners.length, 1);
// predefined listener in the Parser
assert.strictEqual(listeners[0].name, "linkListener");
firstChild.addEventListener("remove", f);
listeners = firstChild.listEventListeners("remove");
assert.strictEqual(listeners.length, 2);
assert.strictEqual(listeners[1], f);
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
var root = Parser.parse("a\nb");
assert.deepStrictEqual(root.posFromIndex(3), {top: 1, left: 1});
assert.deepStrictEqual(root.posFromIndex(-1), {top: 1, left: 0});
assert.strictEqual(root.posFromIndex(4), undefined);
```

</details>

## remove

<details>
	<summary>Expand</summary>

**param**: `boolean` whether to remove the current line if it is empty, optional  
Remove the current node.

```js
// remove (main)
var root = Parser.parse("x\n[[a|b]]\n\ny"),
	link = root.querySelector("link"),
	{lastChild} = link;
assert.equal(link, "[[a|b]]");
assert.equal(lastChild, "b");
lastChild.remove();
assert.equal(link, "[[a]]");
link.remove(true);
assert.equal(root, "x\n\ny");
```

</details>

## removeAllEventListeners

<details>
	<summary>Expand</summary>

**param**: `string | string[]` type of event  
Remove all listeners for the event.

```js
// removeAllEventListeners (main)
var root = Parser.parse(""),
	counter = 0;
var f = () => {
	counter++;
};
var g = () => {
	counter += 2;
};
root.addEventListener("x", f);
root.addEventListener("x", g);
root.addEventListener("y", f);
root.addEventListener("z", g);
root.dispatchEvent(new Event("x"));
assert.strictEqual(counter, 3);
root.dispatchEvent(new Event("y"));
assert.strictEqual(counter, 4);
root.dispatchEvent(new Event("z"));
assert.strictEqual(counter, 6);
root.removeAllEventListeners("x");
root.dispatchEvent(new Event("x"));
assert.strictEqual(counter, 6);
root.dispatchEvent(new Event("y"));
assert.strictEqual(counter, 7);
root.dispatchEvent(new Event("z"));
assert.strictEqual(counter, 9);
root.removeAllEventListeners(["y", "z"]);
root.dispatchEvent(new Event("y"));
root.dispatchEvent(new Event("z"));
assert.strictEqual(counter, 9);
```

</details>

## removeEventListener

<details>
	<summary>Expand</summary>

**param**: `string | string[]` type of event  
**param**: `Function` listener  
Remove event listeners.

```js
// removeEventListener (main)
var root = Parser.parse(""),
	counter = 0;
var listener = () => {
	counter++;
};
root.addEventListener("x", listener);
root.addEventListener("y", listener);
root.addEventListener("z", listener);
root.dispatchEvent(new Event("x"));
assert.strictEqual(counter, 1);
root.dispatchEvent(new Event("y"));
assert.strictEqual(counter, 2);
root.dispatchEvent(new Event("z"));
assert.strictEqual(counter, 3);
root.removeEventListener("x", listener);
root.dispatchEvent(new Event("x"));
assert.strictEqual(counter, 3);
root.dispatchEvent(new Event("y"));
assert.strictEqual(counter, 4);
root.dispatchEvent(new Event("z"));
assert.strictEqual(counter, 5);
root.removeEventListener(["y", "z"], listener);
root.dispatchEvent(new Event("y"));
root.dispatchEvent(new Event("z"));
assert.strictEqual(counter, 5);
```

</details>

## replaceWith

<details>
	<summary>Expand</summary>

**param**: `AstNode | string` Nodes to insert  
Replaces the current node with new nodes.

```js
// replaceWith (main)
var root = Parser.parse("a"),
	{firstChild} = root;
firstChild.replaceWith("b", "c");
assert.equal(root, "bc");
```

</details>
