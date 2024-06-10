<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [name](#name)
	- [link](#link)
	- [fragment](#fragment)
	- [innerText](#innertext)
	- [selfLink](#selflink)
	- [interwiki](#interwiki)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)
	- [setTarget](#settarget)
	- [setLinkText](#setlinktext)
	- [setLangLink](#setlanglink)
	- [setFragment](#setfragment)
	- [asSelfLink](#asselflink)
	- [pipeTrick](#pipetrick)

</details>

# Other Languages

- [English](./LinkToken-%28EN%29)

# 简介

内链，包括跨维基链接。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## name

<details>
	<summary>展开</summary>

**type**: `string`  
规范化的目标页面名称，只读。

```js
// name (main)
var {firstChild} = Parser.parse('[[a]]');
assert.strictEqual(firstChild.name, 'A');
firstChild.firstChild.setText('b', 0);
assert.strictEqual(firstChild.name, 'B');
```

</details>

## link

<details>
	<summary>展开</summary>

**type**: [`Title`](./Title)  
完整链接。

```js
// link (main)
var {firstChild} = Parser.parse('[[a]]');
assert.deepStrictEqual({...firstChild.link}, {
	valid: true,
	ns: 0,
	fragment: undefined,
	interwiki: '',
});
firstChild.link = 'b';
assert.equal(firstChild, '[[:b]]'); // 自动在开头添加':'
assert.strictEqual(firstChild.name, 'B');
```

</details>

## fragment

<details>
	<summary>展开</summary>

**type**: `string`  

```js
// fragment (main)
var {firstChild} = Parser.parse('[[#%7B%7D]]');
assert.strictEqual(firstChild.fragment, '{}');
firstChild.fragment = 'a';
assert.equal(firstChild, '[[#a]]');
```

</details>

## innerText

<details>
	<summary>展开</summary>

**type**: `string`  
链接显示文字。

```js
// innerText (main)
var {firstChild, lastChild} = Parser.parse('[[a]][[b|c]]');
assert.equal(firstChild, '[[a]]');
assert.equal(lastChild, '[[b|c]]');
assert.strictEqual(firstChild.innerText, 'a');
assert.strictEqual(lastChild.innerText, 'c');
firstChild.innerText = 'b';
assert.equal(firstChild, '[[a|b]]');
```

</details>

## selfLink

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否链接到自身。

```js
// selfLink (main)
var {firstChild} = Parser.parse('[[a#a]]');
assert(!firstChild.selfLink);
firstChild.selfLink = true;
assert.equal(firstChild, '[[#a]]');
```

</details>

## interwiki

<details>
	<summary>展开</summary>

**type**: `string`  
跨维基前缀。

```js
// interwiki (main)
var firstChild;
Parser.config = 'moegirl'; // 跨维基前缀依赖每个MediaWiki站点具体的设定
({firstChild} = Parser.parse('[[zhwp:a]]'));
assert.strictEqual(firstChild.interwiki, 'zhwp');
firstChild.interwiki = 'enwp';
assert.equal(firstChild, '[[:enwp:A]]');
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
var {firstChild: {lastChild}} = Parser.parse('[//a [[%61{{lj|b}}|c|]]]');
assert.equal(lastChild, '[[%61{{lj|b}}|c|]]');
assert.deepStrictEqual(lastChild.lint(), [
	{
		rule: 'unknown-page',
		severity: 'warning',
		message: 'template in an internal link target',
		startLine: 0,
		startCol: 7,
		startIndex: 7,
		endLine: 0,
		endCol: 18,
		endIndex: 18,
	},
	{
		rule: 'url-encoding',
		severity: 'error',
		message: 'unnecessary URL encoding in an internal link',
		startLine: 0,
		startCol: 7,
		startIndex: 7,
		endLine: 0,
		endCol: 18,
		endIndex: 18,
	},
	{
		rule: 'pipe-like',
		severity: 'warning',
		message: 'additional "|" in the link text',
		startLine: 0,
		startCol: 19,
		startIndex: 19,
		endLine: 0,
		endCol: 21,
		endIndex: 21,
		suggestions: [
			{
				desc: 'escape',
				range: [19, 21],
				text: 'c&#124;',
			},
		],
	},
	{
		rule: 'nested-link',
		severity: 'error',
		message: 'internal link in an external link',
		startLine: 0,
		startCol: 5,
		startIndex: 5,
		endLine: 0,
		endCol: 23,
		endIndex: 23,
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
var {firstChild} = Parser.parse('[[a]]');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setTarget

<details>
	<summary>展开</summary>

**param**: `string`  
设置链接目标。

```js
// setTarget (main)
var {firstChild} = Parser.parse('[[a]]');
firstChild.setTarget('b');
assert.equal(firstChild, '[[:b]]'); // 自动在开头添加':'
```

</details>

## setLinkText

<details>
	<summary>展开</summary>

**param**: `string`  
设置链接显示文字。

```js
// setLinkText (main)
var {firstChild} = Parser.parse('[[a]]');
firstChild.setLinkText('b');
assert.equal(firstChild, '[[a|b]]');
firstChild.setLinkText('c');
assert.equal(firstChild, '[[a|c]]');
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
({firstChild} = Parser.parse('[[a]]'));
firstChild.setLangLink('en', 'b');
assert.equal(firstChild, '[[en:b]]'); // 与setTarget方法不同，开头没有':'
```

</details>

## setFragment

<details>
	<summary>展开</summary>

**param**: `string`  
设置fragment。

```js
// setFragment (main)
var {firstChild} = Parser.parse('[[a]]');
firstChild.setFragment('b');
assert.equal(firstChild, '[[:A#b]]'); // 这个方法会同时规范化页面名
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
```

</details>

## pipeTrick

<details>
	<summary>展开</summary>

自动生成管道符后的链接文字。

```js
// pipeTrick (main)
var {firstChild} = Parser.parse('[[a (b)]]');
firstChild.pipeTrick();
assert.equal(firstChild, '[[a (b)|a]]');
```

</details>
