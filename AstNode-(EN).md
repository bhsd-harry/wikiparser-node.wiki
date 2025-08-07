<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [childNodes ✅](#childnodes)
	- [firstChild ✅](#firstchild)
	- [lastChild ✅](#lastchild)
	- [parentNode ✅](#parentnode)
	- [nextSibling ✅](#nextsibling)
	- [previousSibling ✅](#previoussibling)
	- [offsetHeight ✅](#offsetheight)
	- [offsetWidth ✅](#offsetwidth)
	- [nextElementSibling](#nextelementsibling)
	- [previousElementSibling](#previouselementsibling)
	- [nextVisibleSibling](#nextvisiblesibling)
	- [previousVisibleSibling](#previousvisiblesibling)
	- [isConnected](#isconnected)
	- [eof](#eof)
	- [offsetTop](#offsettop)
	- [offsetLeft](#offsetleft)
	- [style](#style)
	- [font](#font)
	- [bold](#bold)
	- [italic](#italic)
- [Methods](#methods)
	- [getRootNode ✅](#getrootnode)
	- [indexFromPos ✅](#indexfrompos)
	- [posFromIndex ✅](#posfromindex)
	- [getRelativeIndex ✅](#getrelativeindex)
	- [getAbsoluteIndex ✅](#getabsoluteindex)
	- [getBoundingClientRect ✅](#getboundingclientrect)
	- [is ✅](#is)
	- [getLines ✅](#getlines)
	- [isEqualNode](#isequalnode)
	- [after](#after)
	- [before](#before)
	- [remove](#remove)
	- [replaceWith](#replacewith)
	- [contains](#contains)
	- [addEventListener](#addeventlistener)
	- [removeEventListener](#removeeventlistener)
	- [removeAllEventListeners](#removealleventlisteners)
	- [listEventListeners](#listeventlisteners)
	- [dispatchEvent](#dispatchevent)
	- [getAncestors](#getancestors)
	- [compareDocumentPosition](#comparedocumentposition)
	- [destroy](#destroy)
	- [getLine](#getline)

</details>

# Other Languages

- [简体中文](./AstNode)

# Introduction

AstNode is the parent class of all [text nodes](./AstText-%28EN%29) and other [nodes](./AstElement-%28EN%29), modeled after the [Node](https://developer.mozilla.org/en-US/docs/Web/API/Node) class, with properties and methods very similar to the Node class.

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
assert.deepStrictEqual(lastChild.childNodes, []);
```

</details>

## firstChild

<details>
	<summary>✅ Expand</summary>

**type**: `AstNode`  
First child node, read-only.

```js
// firstChild
var root = Parser.parse('a'),
	{firstChild} = root;
assert.equal(firstChild, 'a');
assert.strictEqual(firstChild.firstChild, undefined);
```

</details>

## lastChild

<details>
	<summary>✅ Expand</summary>

**type**: `AstNode`  
Last child node, read-only.

```js
// lastChild
var root = Parser.parse('a'),
	{lastChild} = root;
assert.equal(lastChild, 'a');
assert.strictEqual(lastChild.lastChild, undefined);
```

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
assert.strictEqual(root.parentNode, undefined);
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
assert.strictEqual(lastChild.nextSibling, undefined);
```

</details>

## previousSibling

<details>
	<summary>✅ Expand</summary>

**type**: `AstNode`  
Previous sibling node, read-only.

```js
// previousSibling
var {firstChild, lastChild} = Parser.parse('[[a]]b');
assert.equal(firstChild, '[[a]]');
assert.equal(lastChild, 'b');
assert.strictEqual(lastChild.previousSibling, firstChild);
assert.strictEqual(firstChild.previousSibling, undefined);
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
var root = Parser.parse('ab\nc');
assert.strictEqual(root.offsetWidth, 1);
```

</details>

## nextElementSibling

<details>
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
Next non-text sibling node, read-only.

```js
// nextElementSibling (main)
var {childNodes: [a, b, c]} = Parser.parse('[[a]]b{{c}}');
assert.equal(a, '[[a]]');
assert.equal(b, 'b');
assert.equal(c, '{{c}}');
assert.strictEqual(a.nextElementSibling, c);
assert.strictEqual(b.nextElementSibling, c);
assert.strictEqual(c.nextElementSibling, undefined);
```

</details>

## previousElementSibling

<details>
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
Previous non-text sibling node, read-only.

```js
// previousElementSibling (main)
var {childNodes: [a, b, c]} = Parser.parse('[[a]]b{{c}}');
assert.equal(a, '[[a]]');
assert.equal(b, 'b');
assert.equal(c, '{{c}}');
assert.strictEqual(c.previousElementSibling, a);
assert.strictEqual(b.previousElementSibling, a);
assert.strictEqual(a.previousElementSibling, undefined);
```

</details>

## nextVisibleSibling

<details>
	<summary>Expand</summary>

**type**: `AstNode`  
Next visible sibling node, read-only.

```js
// nextVisibleSibling (main)
var {firstChild, lastChild} = Parser.parse('[[a]]<!--b--><noinclude>c');
assert.equal(firstChild, '[[a]]');
assert.equal(lastChild, 'c');
assert.strictEqual(firstChild.nextVisibleSibling, lastChild);
```

</details>

## previousVisibleSibling

<details>
	<summary>Expand</summary>

**type**: `AstNode`  
Previous visible sibling node, read-only.

```js
// previousVisibleSibling (main)
var {firstChild, lastChild} = Parser.parse('a<!--b--><noinclude>{{c}}');
assert.equal(firstChild, 'a');
assert.equal(lastChild, '{{c}}');
assert.strictEqual(lastChild.previousVisibleSibling, firstChild);
```

</details>

## isConnected

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether the node has a root node, read-only.

```js
// isConnected (main)
var root = Parser.parse('a'),
	{firstChild} = root;
assert.ok(root.isConnected);
assert.ok(firstChild.isConnected);
firstChild.remove();
assert.ok(!firstChild.isConnected);
root.append(firstChild);
assert.ok(firstChild.isConnected);
```

</details>

## eof

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether there are other nodes (excluding descendants) behind, read-only.

```js
// eof (main)
var root = Parser.parse('a[[b]]\n'),
	{firstChild, firstElementChild} = root,
	{lastChild} = firstElementChild;
assert.equal(firstChild, 'a');
assert.equal(firstElementChild, '[[b]]');
assert.equal(lastChild, 'b');
assert.ok(root.eof);
assert.ok(!firstChild.eof);
assert.ok(firstElementChild.eof); // trailing whitespace is ignored
assert.ok(lastChild.eof);
```

</details>

## offsetTop

<details>
	<summary>Expand</summary>

**type**: `number`  
Row number relative to the parent container (starting from `0`), read-only.

```js
// offsetTop (main)
var root = Parser.parse('a\n[[b]]'),
	{firstChild, lastChild} = root;
assert.equal(lastChild, '[[b]]');
assert.strictEqual(root.offsetTop, 0);
assert.strictEqual(firstChild.offsetTop, 0);
assert.strictEqual(lastChild.offsetTop, 1);
```

</details>

## offsetLeft

<details>
	<summary>Expand</summary>

**type**: `number`  
Column number relative to the parent container (starting from `0`), read-only.

```js
// offsetLeft (main)
var root = Parser.parse('[[a]]\nb'),
	{firstChild, lastChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(root.offsetLeft, 0);
assert.strictEqual(firstChild.offsetLeft, 0);
assert.strictEqual(lastChild.offsetLeft, 5);
```

</details>

## style

<details>
	<summary>Expand</summary>

**type**: `{top: number, left: number, height: number, width: number, padding: number}`  
Position, size and padding, read-only.

```js
// style (main)
var root = Parser.parse('a\n[[b]]'),
	{firstChild, lastChild} = root;
assert.equal(lastChild, '[[b]]');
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

## font

<details>
	<summary>Expand</summary>

*version added: 1.8.0*

Font style.

```js
// font (main)
var {
		childNodes: [, text],
		lastChild,
	} = Parser.parse("''a'''\n'''''[//b c''d]e"),
	linkText = lastChild.previousSibling.lastChild;
assert.equal(text, "a'");
assert.equal(linkText, "c''d");
assert.equal(lastChild, 'e');
assert.deepStrictEqual(text.font, {
	italic: true,
	bold: false,
});
assert.deepStrictEqual(linkText.firstChild.font, {
	italic: true,
	bold: true,
});
assert.deepStrictEqual(linkText.lastChild.font, {
	italic: false,
	bold: true,
});
assert.deepStrictEqual(lastChild.font, {
	italic: false,
	bold: true,
});
```

</details>

## bold

<details>
	<summary>Expand</summary>

*version added: 1.8.0*

Whether it is bold.

```js
// bold (main)
var {
		childNodes: [, text],
		lastChild,
	} = Parser.parse("''a'''\n'''''[//b c''d]e"),
	linkText = lastChild.previousSibling.lastChild;
assert.equal(text, "a'");
assert.equal(linkText, "c''d");
assert.equal(lastChild, 'e');
assert.strictEqual(text.bold, false);
assert.strictEqual(linkText.firstChild.bold, true);
assert.strictEqual(linkText.lastChild.bold, true);
assert.strictEqual(lastChild.bold, true);
```

</details>

## italic

<details>
	<summary>Expand</summary>

*version added: 1.8.0*

Whether it is italic.

```js
// italic (main)
var {
		childNodes: [, text],
		lastChild,
	} = Parser.parse("''a'''\n'''''[//b c''d]e"),
	linkText = lastChild.previousSibling.lastChild;
assert.equal(text, "a'");
assert.equal(linkText, "c''d");
assert.equal(lastChild, 'e');
assert.strictEqual(text.italic, true);
assert.strictEqual(linkText.firstChild.italic, true);
assert.strictEqual(linkText.lastChild.italic, false);
assert.strictEqual(lastChild.italic, false);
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
var root = Parser.parse('[[a]]'),
	{firstChild: {firstChild}} = root;
assert.equal(firstChild, 'a');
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
var root = Parser.parse('a\nb');
assert.strictEqual(root.indexFromPos(0, 0), 0);
assert.strictEqual(root.indexFromPos(0, 1), 1);
assert.strictEqual(root.indexFromPos(1, 0), 2);
assert.strictEqual(root.indexFromPos(1, 1), 3);
assert.strictEqual(root.indexFromPos(2, 0), undefined);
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

**param**: `number` the index of the child node, optional  
**returns**: `number`  
Get the character position of a child node (or itself) relative to the parent node.

```js
// getRelativeIndex
var root = Parser.parse('a[[b]]'),
	{lastChild} = root,
	{firstChild} = lastChild;
assert.equal(lastChild, '[[b]]');
assert.equal(firstChild, 'b');
assert.strictEqual(root.getRelativeIndex(), 0);
assert.strictEqual(root.getRelativeIndex(0), 0);
assert.strictEqual(root.getRelativeIndex(1), 1);
assert.strictEqual(root.getRelativeIndex(2), 6);
assert.strictEqual(lastChild.getRelativeIndex(), 1);
assert.strictEqual(lastChild.getRelativeIndex(0), 2);
// 插入新的子节点必须使用`|`作为分隔符
assert.strictEqual(lastChild.getRelativeIndex(1), 4);
assert.strictEqual(firstChild.getRelativeIndex(), 2);
assert.strictEqual(firstChild.getRelativeIndex(0), 0);
```

</details>

## getAbsoluteIndex

<details>
	<summary>✅ Expand</summary>

**returns**: `number`  
Get the absolute character position of the current node.

```js
// getAbsoluteIndex
var root = Parser.parse('a[[b]]'),
	{lastChild} = root,
	{firstChild} = lastChild;
assert.equal(lastChild, '[[b]]');
assert.equal(firstChild, 'b');
assert.strictEqual(root.getAbsoluteIndex(), 0);
assert.strictEqual(lastChild.getAbsoluteIndex(), 1);
assert.strictEqual(firstChild.getAbsoluteIndex(), 3);
```

</details>

## getBoundingClientRect

<details>
	<summary>✅ Expand</summary>

**returns**: `{top: number, left: number, height: number, width: number}`  
Get the row and column position and size of the current node.

```js
// getBoundingClientRect
var {firstChild, lastChild} = Parser.parse('a\n[[b]]');
assert.equal(lastChild, '[[b]]');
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

## is

<details>
	<summary>✅ Expand</summary>

*version added: 1.10.0*

**param**: `string` Node type  
**returns**: `boolean`  
Check if the node is of a certain type.

```js
// is
var root = Parser.parse('a');
assert.ok(root.is('root'));
assert.ok(!root.firstChild.is('link'));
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
	Parser.parse('a\nb').getLines(),
	[
		['a', 0, 1],
		['b', 2, 3],
	],
);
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
var a = Parser.parse('[[a]]'),
	b = Parser.parse('[[a]]'),
	c = Parser.parse('[[ a]]'),
	d = a.firstChild,
	e = Parser.parse('<!--[[a]]-->').firstChild.firstChild,
	f = Parser.parse('[[a]]', true);
assert.equal(d, '[[a]]');
assert.equal(e, '[[a]]');
assert.ok(a.isEqualNode(b));
assert.ok(!a.isEqualNode(c));
assert.ok(!a.isEqualNode(d));
assert.ok(!a.isEqualNode(e));
assert.ok(a.isEqualNode(f));
assert.ok(!d.isEqualNode(e));
```

</details>

## after

<details>
	<summary>Expand</summary>

**param**: `AstNode | string` Nodes to insert  
Inserts sibling nodes in the back.

```js
// after (main)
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
// before (main)
var root = Parser.parse('a'),
	{firstChild} = root;
firstChild.before('b', 'c');
assert.equal(root, 'bca');
```

</details>

## remove

<details>
	<summary>Expand</summary>

**param**: `boolean` whether to remove the current line if it is empty, optional  
Remove the current node.

```js
// remove (main)
var root = Parser.parse('x\n[[a|b]]\ny'),
	{firstElementChild} = root,
	{lastChild} = firstElementChild;
assert.equal(firstElementChild, '[[a|b]]');
assert.equal(lastChild, 'b');
lastChild.remove();
assert.equal(firstElementChild, '[[a]]');
firstElementChild.remove(true);
assert.equal(root, 'x\ny');
```

</details>

## replaceWith

<details>
	<summary>Expand</summary>

**param**: `AstNode | string` Nodes to insert  
Replaces the current node with new nodes.

```js
// replaceWith (main)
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
// contains (main)
var root = Parser.parse('a'),
	{firstChild} = root;
assert.ok(root.contains(root));
assert.ok(root.contains(firstChild));
assert.ok(!firstChild.contains(root));
```

</details>

## addEventListener

<details>
	<summary>Expand</summary>

**param**: `string | string[]` type of event  
**param**: `Function` listener  
**param**: `{once?: boolean}` options  
Add event listeners. Used in conjunction with the [`dispatchEvent`](#dispatchevent) method.

```js
// addEventListener (main)
var root = Parser.parse(''),
	counter = 0;
var listener = (_, data) => {
	counter += data;
};
root.addEventListener('x', listener);
root.addEventListener('y', listener, {once: true});
root.dispatchEvent(new Event('x'), 1);
assert.strictEqual(counter, 1);
root.dispatchEvent(new Event('x'), 2);
assert.strictEqual(counter, 3);
root.dispatchEvent(new Event('y'), 3);
assert.strictEqual(counter, 6);
root.dispatchEvent(new Event('y'), 4);
assert.strictEqual(counter, 6);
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
var root = Parser.parse(''),
	counter = 0;
var listener = () => {
	counter++;
};
root.addEventListener('x', listener);
root.addEventListener('y', listener);
root.addEventListener('z', listener);
root.dispatchEvent(new Event('x'));
assert.strictEqual(counter, 1);
root.dispatchEvent(new Event('y'));
assert.strictEqual(counter, 2);
root.dispatchEvent(new Event('z'));
assert.strictEqual(counter, 3);
root.removeEventListener('x', listener);
root.dispatchEvent(new Event('x'));
assert.strictEqual(counter, 3);
root.dispatchEvent(new Event('y'));
assert.strictEqual(counter, 4);
root.dispatchEvent(new Event('z'));
assert.strictEqual(counter, 5);
root.removeEventListener(['y', 'z'], listener);
root.dispatchEvent(new Event('y'));
root.dispatchEvent(new Event('z'));
assert.strictEqual(counter, 5);
```

</details>

## removeAllEventListeners

<details>
	<summary>Expand</summary>

**param**: `string | string[]` type of event  
Remove all listeners for the event.

```js
// removeAllEventListeners (main)
var root = Parser.parse(''),
	counter = 0;
var f = () => {
	counter++;
};
var g = () => {
	counter += 2;
};
root.addEventListener('x', f);
root.addEventListener('x', g);
root.addEventListener('y', f);
root.addEventListener('z', g);
root.dispatchEvent(new Event('x'));
assert.strictEqual(counter, 3);
root.dispatchEvent(new Event('y'));
assert.strictEqual(counter, 4);
root.dispatchEvent(new Event('z'));
assert.strictEqual(counter, 6);
root.removeAllEventListeners('x');
root.dispatchEvent(new Event('x'));
assert.strictEqual(counter, 6);
root.dispatchEvent(new Event('y'));
assert.strictEqual(counter, 7);
root.dispatchEvent(new Event('z'));
assert.strictEqual(counter, 9);
root.removeAllEventListeners(['y', 'z']);
root.dispatchEvent(new Event('y'));
root.dispatchEvent(new Event('z'));
assert.strictEqual(counter, 9);
```

</details>

## listEventListeners

<details>
	<summary>Expand</summary>

**param**: `string` type of event  
List event listeners.

```js
// listEventListeners (main)
var {firstChild} = Parser.parse('[[a]]'),
	listeners = firstChild.listEventListeners('remove');
assert.strictEqual(listeners.length, 1);
// predefined listener in the Parser
assert.strictEqual(listeners[0].name, 'linkListener');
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
var root = Parser.parse('a'),
	{firstChild} = root,
	record = '';
var listener = ({target, currentTarget, prevTarget}) => {
	record += `${target.type} ${currentTarget.type} ${prevTarget?.type}\n`;
};
root.addEventListener('x', listener, {once: true});
firstChild.addEventListener('x', listener);
firstChild.dispatchEvent(new Event('x', {bubbles: true}));
assert.strictEqual(record, 'text text undefined\ntext root text\n');
firstChild.dispatchEvent(new Event('x', {bubbles: true}));
assert.strictEqual(
	record,
	'text text undefined\ntext root text\ntext text undefined\n',
);
```

</details>

## getAncestors

<details>
	<summary>Expand</summary>

**returns**: [`Token[]`](./Token-%28EN%29)  
Get all ancestor nodes (from bottom to top).

```js
// getAncestors (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root,
	{lastChild} = firstChild;
assert.equal(firstChild, '[[a]]');
assert.equal(lastChild, 'a');
assert.deepStrictEqual(root.getAncestors(), []);
assert.deepStrictEqual(firstChild.getAncestors(), [root]);
assert.deepStrictEqual(lastChild.getAncestors(), [firstChild, root]);
```

</details>

## compareDocumentPosition

<details>
	<summary>Expand</summary>

**param**: `AstNode`  
**returns**: `number`  
Compare the position of the current node with another node.

```js
// compareDocumentPosition (main)
var root = Parser.parse('[[a]]b'),
	{firstElementChild, lastChild} = root,
	{firstChild} = firstElementChild;
assert.equal(firstElementChild, '[[a]]');
assert.equal(firstChild, 'a');
assert.strictEqual(root.compareDocumentPosition(root), 0);
assert.ok(root.compareDocumentPosition(firstChild) < 0);
assert.ok(firstChild.compareDocumentPosition(root) > 0);
assert.ok(firstElementChild.compareDocumentPosition(lastChild) < 0);
assert.ok(lastChild.compareDocumentPosition(firstElementChild) > 0);
assert.ok(firstChild.compareDocumentPosition(lastChild) < 0);
assert.ok(lastChild.compareDocumentPosition(firstChild) > 0);
```

</details>

## destroy

<details>
	<summary>Expand</summary>

Destroy the node. Will destroy all ancestor nodes in a chain, so please use the [`remove`](#remove) method to detach from the parent node before using it.

```js
// destroy (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
root.destroy();
assert.strictEqual(firstChild.parentNode, undefined);
assert.strictEqual(root.firstChild, undefined);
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
assert.strictEqual(Parser.parse('a\nb').getLine(0), 'a');
```

</details>
