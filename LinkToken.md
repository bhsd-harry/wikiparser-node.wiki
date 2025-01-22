<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [type ✅](#type)
	- [innerText](#innertext)
	- [selfLink](#selflink)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)
	- [setLangLink](#setlanglink)
	- [asSelfLink](#asselflink)
	- [pipeTrick](#pipetrick)

</details>

# Other Languages

- [English](./LinkToken-%28EN%29)

# 简介

内链，包括跨维基链接。LinkToken 继承了 [LinkBaseToken](./LinkBaseToken) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## type

<details>
	<summary>✅ 展开</summary>

**type**: `'link'`  

```js
// type
var {firstChild} = Parser.parse('[[:category:a]]');
assert.strictEqual(firstChild.type, 'link');
```

</details>

## innerText

<details>
	<summary>展开</summary>

**type**: `string`  
链接显示文字。

```js
// innerText (main)
var {firstChild, lastChild} = Parser.parse('[[ : %3f ]][[b| c ]]');
assert.equal(firstChild, '[[ : %3f ]]');
assert.equal(lastChild, '[[b| c ]]');
assert.strictEqual(firstChild.innerText, ' ? ');
assert.strictEqual(lastChild.innerText, ' c ');
firstChild.innerText = 'd';
assert.equal(firstChild, '[[ : %3f |d]]');
```

</details>

## selfLink

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否链接到自身。

```js
// selfLink (main)
var {firstChild, lastChild} = Parser.parse('[[a#a]][[##]]');
assert.equal(firstChild, '[[a#a]]');
assert.equal(lastChild, '[[##]]');
assert(!firstChild.selfLink);
assert(lastChild.selfLink);
firstChild.selfLink = true;
assert.equal(firstChild, '[[#a]]');
```

</details>

# Methods

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

```js
// lint
var link = Parser.parse('[//a [[b]]]').querySelector('link');
assert.equal(link, '[[b]]');
assert.deepStrictEqual(link.lint(), [
	{
		rule: 'nested-link',
		severity: 'error',
		message: 'internal link in an external link',
		startLine: 0,
		startCol: 5,
		startIndex: 5,
		endLine: 0,
		endCol: 10,
		endIndex: 10,
	},
]);
```

</details>

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {firstChild} = Parser.parse('[[a#b|c]]');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setLangLink

<details>
	<summary>展开</summary>

**param**: `string`  
**param**: `string`  
设置跨语言链接。

```js
// setLangLink (main)
var firstChild;
Parser.config = 'moegirl'; // 跨语言链接依赖每个MediaWiki站点具体的设定
Parser.getConfig();
Parser.config.interwiki.push('en');
({firstChild} = Parser.parse('[[a]]'));
firstChild.setLangLink('en', 'b#c');
assert.equal(firstChild, '[[en:b#c]]');
firstChild.setLangLink('en', ':file:d');
assert.equal(firstChild, '[[en:file:d]]');
```

</details>

## asSelfLink

<details>
	<summary>展开</summary>

**param**: `string`  
修改为到自身的链接。

```js
// asSelfLink (main)
var {firstChild} = Parser.parse('[[a#b]]');
firstChild.asSelfLink();
assert.equal(firstChild, '[[#b]]');
firstChild.asSelfLink('[');
assert.equal(firstChild, '[[#%5B]]');
```

</details>

## pipeTrick

<details>
	<summary>展开</summary>

自动生成管道符后的链接文字。

```js
// pipeTrick (main)
var {children: [a, b, c, d]} = Parser.parse(`[[:file: a  (a)]]
[[:user: b  （b）]]
[[:talk: c (c), c]]
[[:help: d  (d) ]]`);
assert.equal(a, '[[:file: a  (a)]]');
assert.equal(b, '[[:user: b  （b）]]');
assert.equal(c, '[[:talk: c (c), c]]');
assert.equal(d, '[[:help: d  (d) ]]');
a.pipeTrick();
assert.equal(a, '[[:file: a  (a)| a ]]');
b.pipeTrick();
assert.equal(b, '[[:user: b  （b）| b ]]');
c.pipeTrick();
assert.equal(c, '[[:talk: c (c), c| c]]');
d.pipeTrick();
assert.equal(d.toString(), '[[:help: d  (d) | d  (d) ]]');
```

</details>
