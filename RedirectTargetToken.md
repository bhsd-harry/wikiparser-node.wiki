- [简介](#简介)
- [Properties](#properties)
	- [type ✅](#type)
	- [innerText](#innertext)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)

# Other Languages

- [English](./RedirectTargetToken-%28EN%29)

# 简介

重定向目标。RedirectTargetToken 继承了 [LinkBaseToken](./LinkBaseToken) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## type

<details>
	<summary>✅ 展开</summary>

**type**: `'redirect-target'`  

```js
// type
var {firstChild: {lastChild}} = Parser.parse('#redirect [[a]]');
assert.equal(lastChild, '[[a]]');
assert.strictEqual(lastChild.type, 'redirect-target');
```

</details>

## innerText

<details>
	<summary>展开</summary>

*加入的版本: 1.10.0*

**type**: `string`  
链接文本，只读。

```js
// innerText (main)
var {firstChild: {lastChild}} = Parser.parse('#redirect [[a_b#a_b|b]]');
assert.equal(lastChild, '[[a_b#a_b|b]]');
assert.strictEqual(lastChild.innerText, 'A b#a_b');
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
var {firstChild: {lastChild}} = Parser.parse('#redirect [[a|b]]');
assert.equal(lastChild, '[[a|b]]');
assert.deepStrictEqual(lastChild.lint(), [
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

## cloneNode

<details>
	<summary>展开</summary>

**param**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {firstChild: {lastChild}} = Parser.parse('#redirect [[a|b]]');
assert.equal(lastChild, '[[a|b]]');
assert.deepStrictEqual(lastChild.cloneNode(), lastChild);
```

</details>
