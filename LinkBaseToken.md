<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [name ✅](#name)
	- [link ✅](#link)
	- [fragment 🌐](#fragment)
	- [interwiki](#interwiki)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [print 🌐](#print)
	- [json 🌐](#json)
	- [setTarget](#settarget)
	- [setFragment](#setfragment)
	- [setLinkText](#setlinktext)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [English](./LinkBaseToken-%28EN%29)

# 简介

[CategoryToken](./CategoryToken)、[FileToken](./FileToken)、[LinkToken](./LinkToken) 和 [RedirectTargetToken](./RedirectTargetToken) 的父类。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
规范化的目标页面名称，只读。

```js
// name
var {firstChild} = Parser.parse('[[category:a b]]');
assert.strictEqual(firstChild.name, 'Category:A_b');
```

</details>

## link

<details>
	<summary>✅ 展开</summary>

**type**: [`Title`](./Title)  
完整链接。

```js
// link
var {firstChild: {link}} = Parser.parse('[[a]]');
assert.strictEqual(link.title, 'A');
```

```js
// link (main)
var {firstChild} = Parser.parse('[[a]]');
firstChild.link = 'file:b';
assert.equal(firstChild, '[[:file:b]]'); // auto add ':' at the beginning
assert.strictEqual(firstChild.name, 'File:B');

({firstChild} = Parser.parse('[[category:c]]'));
firstChild.link = 'category:d';
assert.equal(firstChild, '[[category:d]]');
assert.strictEqual(firstChild.name, 'Category:D');
```

</details>

## fragment

<details>
	<summary>🌐 展开</summary>

**type**: `string`  

```js
// fragment (print)
var {firstChild} = Parser.parse('[[a#%7B%7D]]');
assert.strictEqual(firstChild.fragment, '{}');
```

```js
// fragment (main)
var {firstChild} = Parser.parse('[[a#%7B%7D]]');
firstChild.fragment = undefined;
assert.equal(firstChild, '[[A]]'); // auto normalize the target page name
firstChild.fragment = 'b';
assert.equal(firstChild, '[[A#b]]');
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
Parser.getConfig();
Parser.config.interwiki.push('zhwp', 'enwp');
({firstChild} = Parser.parse('[[zhwp:a#b]]'));
assert.strictEqual(firstChild.interwiki, 'zhwp');
firstChild.interwiki = 'enwp';
assert.equal(firstChild, '[[enwp:A#b]]');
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
var {firstChild} = Parser.parse('[[category:%61{{lj|a}}#b|c|]]');
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: 'unknown-page',
		severity: 'warning',
		message: 'template in an internal link target',
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 24,
		endIndex: 24,
	},
	{
		rule: 'url-encoding',
		severity: 'error',
		message: 'unnecessary URL encoding in an internal link',
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 24,
		endIndex: 24,
		suggestions: [
			{
				desc: 'decode',
				range: [2, 24],
				text: 'category:a{{lj|a}}#b',
			},
		],
	},
	{
		rule: 'pipe-like',
		severity: 'warning',
		message: 'additional "|" in the link text',
		startLine: 0,
		startCol: 25,
		startIndex: 25,
		endLine: 0,
		endCol: 27,
		endIndex: 27,
		suggestions: [
			{
				desc: 'escape',
				range: [25, 27],
				text: 'c&#124;',
			},
		],
	},
	{
		rule: 'no-ignored',
		severity: 'error',
		message: 'useless fragment',
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 24,
		endIndex: 24,
		fix: {
			range: [22, 24],
			text: '',
			desc: 'remove',
		},
	},
]);
```

</details>

## print

<details>
	<summary>🌐 展开</summary>

**returns**: `string`  
以HTML格式输出。

```js
// print
var {firstChild} = Parser.parse('[[a#b|b]]');
assert.equal(
	firstChild.print(),
	`<span class="wpb-link">[[<span class="wpb-link-target">a#b</span>|<span class="wpb-link-text">b</span>]]</span>`,
);
```

</details>

## json

<details>
	<summary>🌐 展开</summary>

以HTML格式输出。

```js
// json
var {lastChild} = Parser.parse(' [[a#b]]');
assert.deepStrictEqual(lastChild.json(), {
	range: [1, 8],
	type: 'link',
	name: 'A',
	fragment: 'b',
	childNodes: [
		{
			range: [3, 6],
			type: 'link-target',
			childNodes: [
				{
					range: [3, 6],
					data: 'a#b',
				},
			],
		},
	],
});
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
assert.equal(firstChild, '[[b]]');
firstChild.setTarget('category:c');
assert.equal(firstChild, '[[:category:c]]'); // 自动在开头添加':'
```

</details>

## setFragment

<details>
	<summary>展开</summary>

**param**: `string`  
设置fragment。

```js
// setFragment (main)
var {firstChild} = Parser.parse('[[a#a]]');
firstChild.setFragment();
assert.equal(firstChild, '[[A]]'); // 这个方法会同时规范化页面名
firstChild.setFragment('b');
assert.equal(firstChild, '[[A#b]]');
```

</details>

## setLinkText

<details>
	<summary>展开</summary>

**param**: `string`  
设置链接显示文字。

```js
// setLinkText (main)
var {firstChild} = Parser.parse('[[a|a]]');
firstChild.setLinkText();
assert.equal(firstChild, '[[a]]');
firstChild.setLinkText('{{b}}');
assert.equal(firstChild, '[[a|{{b}}]]');
assert.ok(firstChild.querySelector('template#Template:B'));
firstChild.setLinkText('c');
assert.equal(firstChild, '[[a|c]]');
```

</details>

## toHtml

<details>
	<summary>展开</summary>

*加入的版本：1.10.0*

**returns**: `string`  
转换为 HTML。

```js
// toHtml (main)
var firstChild, lastChild;
Parser.config = 'enwiki';
Parser.getConfig();
Parser.config.interwiki.push('mw');
({firstChild, lastChild} = Parser.parse('[[mw:"?| c ]][[ #< ]]'));
assert.strictEqual(
	firstChild.toHtml(),
	'<a class="extiw" href="/wiki/mw%3A%22%3F" title="mw:&quot;?"> c </a>',
);
assert.strictEqual(
	lastChild.toHtml(),
	'<a href="#%3C">#&lt; </a>',
);
```

</details>
