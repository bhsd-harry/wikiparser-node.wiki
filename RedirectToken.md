- [简介](#简介)
- [Properties](#properties)
	- [type ✅](#type)
- [Methods](#methods)
	- [text ✅](#text)
	- [lint ✅](#lint)
	- [print 🌐](#print)
	- [cloneNode](#clonenode)
	- [toHtml](#tohtml)

# Other Languages

- [English](./RedirectToken-%28EN%29)

# 简介

重定向，总是位于页面开头。RedirectToken 继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## type

<details>
	<summary>✅ 展开</summary>

**type**: `'redirect'`  

```js
// type
var {firstChild} = Parser.parse('#redirect [[a]]');
assert.equal(firstChild, '#redirect [[a]]');
assert.strictEqual(firstChild.type, 'redirect');
```

</details>

# Methods

## text

<details>
	<summary>✅ 展开</summary>

**returns**: `string`  
重定向不可见。

```js
// text
var {firstChild} = Parser.parse('#redirect [[a]]');
assert.strictEqual(firstChild.text(), '');
```

</details>

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

```js
// lint
var {firstChild} = Parser.parse('#redirect [[a|b]]');
assert.equal(firstChild, '#redirect [[a|b]]');
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: 'no-ignored',
		severity: 'error',
		message: 'useless link text',
		startLine: 0,
		startCol: 13,
		startIndex: 13,
		endLine: 0,
		endCol: 15,
		endIndex: 15,
		fix: {
			range: [13, 15],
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
var {firstChild} = Parser.parse('\n#redirect [[a]]\n');
assert.equal(
	firstChild.print(),
	`<span class="wpb-redirect">
<span class="wpb-redirect-syntax">#redirect </span><span class="wpb-redirect-target">[[<span class="wpb-link-target">a</span>]]</span>
</span>`,
);
```

</details>

## cloneNode

<details>
	<summary>展开</summary>

**param**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {firstChild} = Parser.parse('#redirect [[a|b]]');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## toHtml

<details>
	<summary>展开</summary>

*加入的版本: 1.10.0*

**returns**: `string`  
转换为 HTML。

```js
// toHtml (main)
var {firstChild} = Parser.parse('#redirect [[a#b|c]]');
assert.strictEqual(
	firstChild.toHtml(),
	`<ul class="redirectText"><li><a href="/wiki/A#b" title="A">A#b</a></li></ul>`,
);
```

</details>
