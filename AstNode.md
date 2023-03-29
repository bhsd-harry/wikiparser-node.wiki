<details>
	<summary>目录</summary>

- [AstNode 简介](#astnode-简介)
- [Instance Properties](#instance-properties)
	- [childNodes](#childnodes)
	- [type](#type)
- [Prototype Properties](#prototype-properties)
	- [eof](#eof)
	- [firstChild](#firstchild)
	- [isConnected](#isconnected)
	- [lastChild](#lastchild)
	- [nextElementSibling](#nextelementsibling)
	- [nextSibling](#nextsibling)
	- [offsetHeight](#offsetheight)
	- [offsetLeft](#offsetleft)
	- [offsetTop](#offsettop)
	- [offsetWidth](#offsetwidth)
	- [ownerDocument](#ownerdocument)
	- [parentNode](#parentnode)
	- [previousElementSibling](#previouselementsibling)
	- [previousSibling](#previoussibling)
	- [style](#style)
- [Methods](#methods)
	- [after](#after)
	- [appendChild](#appendchild)
	- [before](#before)
	- [compareDocumentPosition](#comparedocumentposition)
	- [contains](#contains)
	- [getAbsoluteIndex](#getabsoluteindex)
	- [getAncestors](#getancestors)
	- [getBoundingClientRect](#getboundingclientrect)
	- [getGaps](#getgaps)
	- [getPadding](#getpadding)
	- [getRelativeIndex](#getrelativeindex)
	- [getRootNode](#getrootnode)
	- [indexFromPos](#indexfrompos)
	- [insertAt](#insertat)
	- [insertBefore](#insertbefore)
	- [isEqualNode](#isequalnode)
	- [normalize](#normalize)
	- [posFromIndex](#posfromindex)
	- [remove](#remove)
	- [removeAt](#removeat)
	- [removeChild](#removechild)
	- [replaceChild](#replacechild)
	- [replaceWith](#replacewith)
	- [text](#text)
</details>

# AstNode 简介

AstNode 是所有语法树[节点](./Tokens)的基类，仿照 [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) 类设计，属性和方法也和 HTMLElement 类非常相似。  
✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser) 版本中可用。

# Instance Properties

## childNodes

<details>
	<summary>✅ 展开</summary>

**type**: `this[]`  
全部子节点构成的数组，只读。
</details>

## type

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
不同的节点对应不同的 type。
</details>

# Prototype Properties

## eof

<details>
	<summary>展开</summary>

**type**: `boolean`  
后方是否还有其他节点（不含后代）。

```js
var root = Parser.parse('a[[b]]');
assert.strictEqual(root.eof, true);
assert.strictEqual(String(root.firstChild), 'a');
assert.strictEqual(root.firstChild.eof, false);
assert.strictEqual(String(root.lastChild), '[[b]]');
assert.strictEqual(root.lastChild.eof, true);
```
</details>

## firstChild

<details>
	<summary>✅ 展开</summary>

**type**: `this`  
首位子节点，只读。
</details>

## isConnected

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否有根节点，只读。

```js
var {firstChild} = Parser.parse('a');
assert.strictEqual(firstChild.isConnected, true);
firstChild.remove();
assert.strictEqual(firstChild.isConnected, false);
```
</details>

## lastChild

<details>
	<summary>✅ 展开</summary>

**type**: `this`  
末位子节点，只读。
</details>

## nextElementSibling

<details>
	<summary>展开</summary>

**type**: `AstElement`  
后一个非文本兄弟节点。

```js
var {childNodes: [link,, template]} = Parser.parse('[[a]]b{{c}}');
assert.strictEqual(String(link), '[[a]]');
assert.strictEqual(String(template), '{{c}}');
assert.strictEqual(link.nextElementSibling, template);
```
</details>

## nextSibling

<details>
	<summary>✅ 展开</summary>

**type**: `this`  
后一个兄弟节点，只读。
</details>

## offsetHeight

<details>
	<summary>✅ 展开</summary>

**type**: `number`  
行数，只读。

```js
var root = Parser.parse('a\nb');
assert.strictEqual(root.offsetHeight, 2);
```
</details>

## offsetLeft

<details>
	<summary>展开</summary>

**type**: `number`  
起始位置相对于父容器的列号（从 `0` 开始计数），只读。

```js
var {lastChild} = Parser.parse('a[[b]]');
assert.strictEqual(String(lastChild), '[[b]]');
assert.strictEqual(lastChild.offsetLeft, 1);
```
</details>

## offsetTop

<details>
	<summary>展开</summary>

**type**: `number`  
起始位置相对于父容器的行号（从 `0` 开始计数），只读。

```js
var {lastChild} = Parser.parse('a\n[[b]]');
assert.strictEqual(String(lastChild), '[[b]]');
assert.strictEqual(lastChild.offsetTop, 1);
```
</details>

## offsetWidth

<details>
	<summary>✅ 展开</summary>

**type**: `number`  
最后一行的列数，只读。

```js
var root = Parser.parse('a\nb');
assert.strictEqual(root.offsetWidth, 1);
```
</details>

## ownerDocument

<details>
	<summary>展开</summary>

**type**: `boolean`  
根节点（排除自身），只读。

```js
var root = Parser.parse('a');
assert.strictEqual(root.firstChild.ownerDocument, root);
assert.strictEqual(root.ownerDocument, undefined);
```
</details>

## parentNode

<details>
	<summary>✅ 展开</summary>

**type**: `this`  
父节点，只读。
</details>

## previousElementSibling

<details>
	<summary>展开</summary>

**type**: `AstElement`  
前一个非文本兄弟节点。

```js
var {childNodes: [link,, template]} = Parser.parse('[[a]]b{{c}}');
assert.strictEqual(String(link), '[[a]]');
assert.strictEqual(String(template), '{{c}}');
assert.strictEqual(template.previousElementSibling, link);
```
</details>

## previousSibling

<details>
	<summary>✅ 展开</summary>

**type**: `this`  
前一个兄弟节点，只读。
</details>

## style

<details>
	<summary>展开</summary>

**type**: `{top: number, left: number, height: number, width: number, padding: number}`  
位置、大小和 [padding](#getpadding)，只读。

```js
var {lastChild} = Parser.parse('a\n[[b]]');
assert.strictEqual(String(lastChild), '[[b]]');
assert.deepStrictEqual(lastChild.style, {top: 1, left: 0, height: 1, width: 5, padding: 2});
```
</details>

# Methods

## after

<details>
	<summary>展开</summary>

**type**: `(...nodes: (string|this)[]) => void`  
在后方批量插入兄弟节点。

```js
var root = Parser.parse('a'),
    {firstChild} = root;
firstChild.after('b', 'c');
assert.strictEqual(String(root), 'abc');
```
</details>

## appendChild

<details>
	<summary>展开</summary>

**type**: `(node: string|this) => this`  
在尾部插入子节点。

```js
var root = Parser.parse('a');
root.appendChild('b');
assert.strictEqual(String(root), 'ab');
```
</details>

## before

<details>
	<summary>展开</summary>

**type**: `(...nodes: (string|this)[]) => void`  
在前方批量插入兄弟节点。

```js
var root = Parser.parse('a'),
    {firstChild} = root;
firstChild.before('b', 'c');
assert.strictEqual(String(root), 'bca');
```
</details>

## compareDocumentPosition

<details>
	<summary>展开</summary>

**type**: `(other: this) => number`  
比较和另一个节点的相对位置，只关心结果的正负号。

```js
var root = Parser.parse('[[a]]b'),
    {childNodes: [a, b]} = root,
    {firstChild} = a;
assert.strictEqual(String(a), '[[a]]');
assert.strictEqual(String(b), 'b');
assert.strictEqual(String(firstChild), 'a');
assert.strictEqual(root.compareDocumentPosition(root), 0);
assert.strictEqual(root.compareDocumentPosition(firstChild), -1);
assert.strictEqual(firstChild.compareDocumentPosition(root), 1);
assert.strictEqual(a.compareDocumentPosition(b) < 0, true);
assert.strictEqual(firstChild.compareDocumentPosition(b) < 0, true);
assert.strictEqual(b.compareDocumentPosition(firstChild) > 0, true);
```
</details>

## contains

<details>
	<summary>展开</summary>

**type**: `(node: this) => boolean`  
是否是自身或后代节点。

```js
var root = Parser.parse('a'),
    {firstChild} = root;
assert.strictEqual(root.contains(root), true);
assert.strictEqual(root.contains(firstChild), true);
assert.strictEqual(firstChild.contains(root), false);
```
</details>

## getAbsoluteIndex

<details>
	<summary>✅ 展开</summary>

**type**: `() => number`  
获取当前节点的绝对位置。

```js
var {lastChild: link} = Parser.parse('a[[b]]'),
    {lastChild: page} = link;
assert.strictEqual(String(link), '[[b]]');
assert.strictEqual(String(page), 'b');
assert.strictEqual(link.getAbsoluteIndex(), 1);
assert.strictEqual(page.getAbsoluteIndex(), 3);
```
</details>

## getAncestors

<details>
	<summary>展开</summary>

**type**: `() => this[]`  
获取所有祖先节点（自下而上）。

```js
var root = Parser.parse('[[a]]'),
    {firstChild: link} = root,
    {firstChild: page} = link;
assert.strictEqual(String(link), '[[a]]');
assert.strictEqual(String(page), 'a');
assert.deepStrictEqual(page.getAncestors(), [link, root]);
```
</details>

## getBoundingClientRect

<details>
	<summary>展开</summary>

**type**: `() => {top: number, left: number, height: number, width: number}`  
获取当前节点的行列位置和大小。

```js
var {lastChild} = Parser.parse('a\n[[b]]');
assert.strictEqual(String(lastChild), '[[b]]');
assert.deepStrictEqual(lastChild.getBoundingClientRect(), {top: 1, left: 0, height: 1, width: 5});
```
</details>

## getGaps

<details>
	<summary>✅ 展开</summary>

**type**: `(i: number) => number`  
指定子节点和下一个子节点的间距。

```js
var {firstChild} = Parser.parse('{{{a|}}}');
assert.strictEqual(String(firstChild.firstChild), 'a');
assert.strictEqual(firstChild.getGaps(0), 1); // 以模板参数为例
```
</details>

## getPadding

<details>
	<summary>✅ 展开</summary>

**type**: `() => number`  
第一个子节点前的间距。取决于节点类型对应的维基语法。

```js
var root = Parser.parse('[[a]]'),
    {firstChild} = root;
assert.strictEqual(root.getPadding(), 0);
assert.strictEqual(firstChild.getPadding(), 2); // 以内链为例
```
</details>

## getRelativeIndex

<details>
	<summary>✅ 展开</summary>

**type**: `(j?: number) => number`  
获取当前节点的相对字符位置，或其第 `j` 个子节点的相对字符位置。

```js
var {lastChild: link} = Parser.parse('a[[b]]'),
    {lastChild: page} = link;
assert.strictEqual(String(link), '[[b]]');
assert.strictEqual(String(page), 'b');
assert.strictEqual(link.getRelativeIndex(), 1);
assert.strictEqual(link.getRelativeIndex(0), 2);
assert.strictEqual(page.getRelativeIndex(), 2);
```
</details>

## getRootNode

<details>
	<summary>✅ 展开</summary>

**type**: `() => this`  
获取根节点（包含自身）。

```js
var root = Parser.parse('a'),
    {firstChild} = root;
assert.strictEqual(root.getRootNode(), root);
assert.strictEqual(firstChild.getRootNode(), root);
```
</details>

## indexFromPos

<details>
	<summary>展开</summary>

**type**: `(top: number, left: number) => number`  
将字符位置转换为行列号。

```js
var root = Parser.parse('a\nb');
assert.strictEqual(root.indexFromPos(0, 0), 0);
assert.strictEqual(root.indexFromPos(0, 1), 1);
assert.strictEqual(root.indexFromPos(1, 0), 2);
assert.strictEqual(root.indexFromPos(1, 1), 3);
assert.strictEqual(root.indexFromPos(2, 0), undefined);
```
</details>

## insertAt

<details>
	<summary>✅ 展开</summary>

**type**: `(node: string|this, i: number) => this`  
在指定位置插入子节点。

```js
var root = Parser.parse('a');
root.insertAt('b', 0);
assert.strictEqual(String(root), 'ba');
```
</details>

## insertBefore

<details>
	<summary>展开</summary>

**type**: `(node: string|this, reference: this) => this`  
在指定子节点的前方插入子节点。

```js
var root = Parser.parse('a'),
    {firstChild} = root;
root.insertBefore('b', firstChild);
assert.strictEqual(String(root), 'ba');
```
</details>

## isEqualNode

<details>
	<summary>展开</summary>

**type**: `(node: this) => boolean`  
是否是全同节点。

```js
var a = Parser.parse('[[a]]'),
    b = Parser.parse('[[a]]'),
    c = Parser.parse('<noinclude></noinclude>'),
    d = Parser.parse('<noinclude></noinclude>', true);
assert.strictEqual(a.isEqualNode(b), true);
assert.strictEqual(c.isEqualNode(d), false);
```
</details>

## normalize

<details>
	<summary>✅ 展开</summary>

**type**: `() => void`  
合并相邻的文本子节点。

```js
var root = Parser.parse('a');
root.appendChild('b');
root.normalize();
assert.strictEqual(String(root.firstChild), 'ab');
```
</details>

## posFromIndex

<details>
	<summary>✅ 展开</summary>

**type**: `(index: number) => {top: number, left: number}`  
将字符位置转换为行列号。

```js
var root = Parser.parse('a\nb');
assert.deepStrictEqual(root.posFromIndex(0), {top: 0, left: 0});
assert.deepStrictEqual(root.posFromIndex(1), {top: 0, left: 1});
assert.deepStrictEqual(root.posFromIndex(2), {top: 1, left: 0});
assert.deepStrictEqual(root.posFromIndex(3), {top: 1, left: 1});
assert.strictEqual(root.posFromIndex(4), undefined);
```
</details>

## remove

<details>
	<summary>展开</summary>

**type**: `() => void`  
移除当前节点。

```js
var root = Parser.parse('a'),
    {firstChild} = root;
firstChild.remove();
assert.strictEqual(String(root), '');
```
</details>

## removeAt

<details>
	<summary>✅ 展开</summary>

**type**: `(i: number) => this`  
移除指定位置的子节点。

```js
var root = Parser.parse('[[a]]b'),
    {lastChild} = root;
assert.strictEqual(String(lastChild), 'b');
assert.strictEqual(root.removeAt(1), lastChild);
assert.strictEqual(String(root), '[[a]]');
```
</details>

## removeChild

<details>
	<summary>展开</summary>

**type**: `(node: this) => this`  
移除指定子节点。

```js
var root = Parser.parse('[[a]]b'),
    {lastChild} = root;
assert.strictEqual(String(lastChild), 'b');
assert.strictEqual(root.removeChild(lastChild), lastChild);
assert.strictEqual(String(root), '[[a]]');
```
</details>

## replaceChild

<details>
	<summary>展开</summary>

**type**: `(newChild: string|this, oldChild: this) => this`  
替换子节点。

```js
var root = Parser.parse('a'),
    {firstChild} = root;
assert.strictEqual(root.replaceChild('b', firstChild), firstChild);
assert.strictEqual(String(root), 'b');
```
</details>

## replaceWith

<details>
	<summary>展开</summary>

**type**: `(...node: (string|this)[]) => void`  
将当前节点批量替换为新的节点。

```js
var root = Parser.parse('a'),
    {firstChild} = root;
firstChild.replaceWith('b', 'c');
assert.strictEqual(String(root), 'bc');
```
</details>

## text

<details>
	<summary>✅ 展开</summary>

**type**: `() => string`  
源代码的有效部分。

```js
var root = Parser.parse('<!--a-->b');
assert.strictEqual(root.text(), 'b');
```
</details>
