<details>
	<summary>目录</summary>

- [AstElement 简介](#astelement-简介)
- [Prototype Properties](#prototype-properties)
	- [childElementCount](#childelementcount)
	- [children](#children)
	- [clientHeight](#clientheight)
	- [clientWidth](#clientwidth)
	- [firstElementChild](#firstelementchild)
	- [hidden](#hidden)
	- [lastElementChild](#lastelementchild)
	- [length](#length)
	- [nextVisibleSibling](#nextvisiblesibling)
	- [outerText](#outertext)
	- [previousVisibleSibling](#previousvisiblesibling)
- [Methods](#methods)
	- [append](#append)
	- [closest](#closest)
	- [echo](#echo)
	- [getElementById](#getelementbyid)
	- [getElementsByClassName](#getelementsbyclassname)
	- [getElementsByTagName](#getelementsbytagname)
	- [getLine](#getline)
	- [json](#json)
	- [lint](#lint)
	- [matches](#matches)
	- [prepend](#prepend)
	- [print](#print)
	- [querySelector](#queryselector)
	- [querySelectorAll](#queryselectorall)
	- [replaceChildren](#replacechildren)
	- [setText](#settext)
</details>

# AstElement 简介

AstElement 是[非文本节点](./Token)的基类，仿照 [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) 类设计，属性和方法也和 HTMLElement 类非常相似。AstElement 继承了 [AstNode](./AstNode) 类的全部属性和方法，这里不再列出。  
✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser) 版本中可用。  
🌐 在 [Browser](./Home#browser) 版本中可用。

# Prototype Properties

## childElementCount

<details>
	<summary>展开</summary>

**type**: `number`  
非文本子节点总数。

```js
var root = Parser.parse('[[a]]b');
assert.strictEqual(root.childElementCount, 1);
```
</details>

## children

<details>
	<summary>展开</summary>

**type**: `this[]`  
全部非文本子节点。

```js
var root = Parser.parse('a[[b]]'),
    {lastChild} = root;
assert.strictEqual(String(lastChild), '[[b]]');
assert.deepStrictEqual(root.children, [lastChild]);
```
</details>

## clientHeight

<details>
	<summary>展开</summary>

**type**: `number`  
内部高度，仅当内部文本 `innerText` 属性有定义时存在。

```js
var {firstChild: {childNodes: [,, td]}} = Parser.parse('{|\n|a\n|}');
assert.strictEqual(String(td), '\n|a');
assert.strictEqual(td.clientHeight, 1);
```
</details>

## clientWidth

<details>
	<summary>展开</summary>

**type**: `number`  
内部宽度，仅当内部文本 `innerText` 属性有定义时存在。

```js
var {firstChild: {childNodes: [,, td]}} = Parser.parse('{|\n|a\n|}');
assert.strictEqual(String(td), '\n|a');
assert.strictEqual(td.clientWidth, 1);
```
</details>

## firstElementChild

<details>
	<summary>展开</summary>

**type**: `this`  
首位非文本子节点。

```js
var root = Parser.parse('a[[b]]'),
    {lastChild} = root;
assert.strictEqual(String(lastChild), '[[b]]');
assert.deepStrictEqual(root.firstElementChild, lastChild);
```
</details>

## hidden

<details>
	<summary>展开</summary>

**type**: `boolean`  
有效部分是否为空。

```js
var root = Parser.parse('<!--a-->b'),
    {firstChild} = root;
assert.strictEqual(String(firstChild), '<!--a-->');
assert.strictEqual(root.hidden, false);
assert.strictEqual(firstChild.hidden, true);
```
</details>

## lastElementChild

<details>
	<summary>展开</summary>

**type**: `this`  
末位非文本子节点。

```js
var root = Parser.parse('[[a]]b'),
    {firstChild} = root;
assert.strictEqual(String(firstChild), '[[a]]');
assert.deepStrictEqual(root.lastElementChild, firstChild);
```
</details>

## length

<details>
	<summary>✅ 展开</summary>

**type**: `number`  
子节点总数。
</details>

## nextVisibleSibling

<details>
	<summary>展开</summary>

**type**: `this`  
后一个可见的兄弟节点。

```js
var {firstChild, lastChild} = Parser.parse('[[a]]<!--b-->{{c}}');
assert.strictEqual(String(firstChild), '[[a]]');
assert.strictEqual(String(lastChild), '{{c}}');
assert.strictEqual(firstChild.nextVisibleSibling, lastChild);
```
</details>

## outerText

<details>
	<summary>展开</summary>

**type**: `string`  
等效 [text](./AstNode#text) 方法的返回值。  

```js
var root = Parser.parse('<!--a-->b');
assert.strictEqual(root.outerText, 'b');
```
</details>

## previousVisibleSibling

<details>
	<summary>展开</summary>

**type**: `this`  
前一个可见的兄弟节点。

```js
var {firstChild, lastChild} = Parser.parse('[[a]]<!--b-->{{c}}');
assert.strictEqual(String(firstChild), '[[a]]');
assert.strictEqual(String(lastChild), '{{c}}');
assert.strictEqual(lastChild.previousVisibleSibling, firstChild);
```
</details>

# Methods

## append

<details>
	<summary>✅ 展开</summary>

**type**: `(...elements: (string|this)[]) => void`  
在末尾批量插入子节点。

```js
var root = Parser.parse('a');
root.append('b','c');
assert.strictEqual(String(root), 'abc');
```
</details>

## closest

<details>
	<summary>✅ 展开</summary>

**type**: `(selector?: string) => this`  
最近的（满足选择器的）祖先节点。

```js
var root = Parser.parse('[[a]]'),
    {firstChild: link} = root,
    {firstChild: page} = link;
assert.strictEqual(String(link), '[[a]]');
assert.strictEqual(String(page), 'a');
assert.strictEqual(page.closest(), link);
assert.strictEqual(page.closest('root'), root);
assert.strictEqual(page.closest('html'), undefined);
```
</details>

## echo

<details>
	<summary>展开</summary>

**type**: `() => void`  
在命令行界面上以 XML 格式彩色打印语法树。

```js
var root = Parser.parse('[[a]]');
root.echo(); // 请自行运行 Node.js 测试效果
```
</details>

## getElementById

<details>
	<summary>展开</summary>

**type**: `(id: string) => this`  
根据 `id` 属性选择第一个标签。

```js
var root = Parser.parse('[[a|<br id=a>]]<poem id=a></poem>'),
    {firstChild: {lastChild: {firstChild}}} = root;
assert.strictEqual(String(firstChild), '<br id=a>');
assert.strictEqual(root.getElementById('a'), firstChild);
```
</details>

## getElementsByClassName

<details>
	<summary>展开</summary>

**type**: `(className: string) => this[]`  
根据 `class` 属性选择所有标签。

```js
var root = Parser.parse('<br class="a b"><poem class="a c"></poem>'),
    {firstChild, lastChild} = root;
assert.strictEqual(String(firstChild), '<br class="a b">');
assert.strictEqual(String(lastChild), '<poem class="a c"></poem>');
assert.deepStrictEqual(root.getElementsByClassName('a'), [firstChild, lastChild]);
```
</details>

## getElementsByTagName

<details>
	<summary>展开</summary>

**type**: `(name: string) => this[]`  
根据标签名选择所有标签。  

```js
var root = Parser.parse('<i>a</i>'),
    {firstChild, lastChild} = root;
assert.strictEqual(String(firstChild), '<i>');
assert.strictEqual(String(lastChild), '</i>');
assert.deepStrictEqual(root.getElementsByTagName('i'), [firstChild, lastChild]);
```
</details>

## getLine

<details>
	<summary>展开</summary>

**type**: `(n: number) => string`  
获取某一行的源文本。

```js
var root = Parser.parse('a<br\nid=a\n>');
assert.strictEqual(root.getLine(1), 'id=a');
```
</details>

## json

<details>
	<summary>✅ 展开</summary>

**type**: `(file: string) => object`  
将语法树保存为 JSON。

```js
var path = require('path');
var root = Parser.parse('[[a]]'),
    json = root.json('example.json');
assert.deepStrictEqual(json, {
    childNodes: [{
        childNodes: [{
            childNodes: ['a'],
            type: 'link-target',
        }],
        name: 'A',
        type: 'link',
    }],
    type: 'root',
});
// 保存的 JSON 文件都在 wikiparser-node 的 printed/ 路径下
assert.deepStrictEqual(
    require(path.join(require.resolve('wikiparser-node'), '..', 'printed', 'example')),
    json,
);
```
</details>

## lint

<details>
	<summary>✅ 展开</summary>

**type**: `() => LintError[]`  
报告潜在语法错误，详见各类型 [Token](./Tokens) 的文档。
</details>

## matches

<details>
	<summary>展开</summary>

**type**: `(selector: string) => boolean`  
检查是否符合[选择器](./Selector)，包括 `type` 选择器、`name` 选择器、属性选择器、伪选择器、分组选择器和组合器。

```js
var {firstChild} = Parser.parse('<br/>');
assert.strictEqual(firstChild.matches('somethingWrong, root > :is(#br[selfClosing])'), true);
```
</details>

## prepend

<details>
	<summary>展开</summary>

**type**: `(...elements: (string|this)[]) => void`  
在开头批量插入子节点。

```js
var root = Parser.parse('a');
root.prepend('b','c');
assert.strictEqual(String(root), 'bca');
```
</details>

## print

<details>
	<summary>🌐 展开</summary>

**type**: `() => string`  
以HTML格式输出，可直接用于网页代码高亮。

```js
var root = Parser.parse('[[a]]');
assert.strictEqual(
    root.print(),
    '<span class="wpb-root"><span class="wpb-link">[[<span class="wpb-link-target">a</span>]]</span></span>',
);
```
</details>

## querySelector

<details>
	<summary>展开</summary>

**type**: `(selector: string) => this`  
符合选择器的第一个子孙节点。

```js
var root = Parser.parse('[[a|<br id=a>]]<i>'),
    {firstChild: {lastChild: {firstChild}}} = root;
assert.strictEqual(String(firstChild), '<br id=a>');
assert.strictEqual(root.querySelector('html'), firstChild);
```
</details>

## querySelectorAll

<details>
	<summary>展开</summary>

**type**: `(selector: string) => this[]`  
符合选择器的所有子孙节点。

```js
var root = Parser.parse('[[a|<br id=a>]]<i>'),
    {firstChild: {lastChild: {firstChild}}, lastChild} = root;
assert.strictEqual(String(firstChild), '<br id=a>');
assert.strictEqual(String(lastChild), '<i>');
assert.deepStrictEqual(root.querySelectorAll('html'), [firstChild, lastChild]);
```
</details>

## replaceChildren

<details>
	<summary>✅ 展开</summary>

**type**: `(...elements: (string|this)[]) => void`  
批量替换子节点。

```js
var root = Parser.parse('a[[b]]');
root.replaceChildren('c', 'd');
assert.strictEqual(String(root), 'cd');
```
</details>

## setText

<details>
	<summary>✅ 展开</summary>

**type**: `(str: string, i: number) => string`  
修改指定位置的文本子节点。

```js
var root = Parser.parse('a');
assert.strictEqual(root.setText('b', 0), 'a');
assert.strictEqual(String(root), 'b');
```
</details>
