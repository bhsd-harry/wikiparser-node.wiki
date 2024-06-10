<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [name](#name)
	- [link](#link)
	- [sortkey](#sortkey)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)
	- [setTarget](#settarget)
	- [setSortkey](#setsortkey)

</details>

# Other Languages

- [English](./CategoryToken-%28EN%29)

# 简介

分类。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## name

<details>
	<summary>展开</summary>

**type**: `string`  
分类名，只读。

```js
// name (main)
var {firstChild} = Parser.parse('[[category:a]]');
assert.strictEqual(firstChild.name, 'Category:A');
firstChild.firstChild.setText('category:b', 0);
assert.strictEqual(firstChild.name, 'Category:B');
```

</details>

## link

<details>
	<summary>展开</summary>

**type**: `string`  
完整链接。

```js
// link (main)
var {firstChild} = Parser.parse('[[category:a]]');
assert.deepStrictEqual({...firstChild.link}, {
	valid: true,
	ns: 14,
	fragment: undefined,
	interwiki: '',
});
firstChild.link = 'category:b';
assert.equal(firstChild, '[[category:b]]');
assert.strictEqual(firstChild.name, 'Category:B');
```

</details>

## sortkey

<details>
	<summary>展开</summary>

**type**: `string`  
分类关键字。

```js
// sortkey (main)
var {firstChild} = Parser.parse('[[category:a|*]]');
assert.strictEqual(firstChild.sortkey, '*');
firstChild.sortkey = 'b';
assert.equal(firstChild, '[[category:a|b]]');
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
var {firstChild} = Parser.parse('[[category:a#]]');
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: 'no-ignored',
		severity: 'error',
		message: 'useless fragment',
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 13,
		endIndex: 13,
		fix: {
			range: [12, 13],
			text: '',
		},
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
var {firstChild} = Parser.parse('[[category:a#]]');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setTarget

<details>
	<summary>展开</summary>

**param**: `string` 分类目标  
设置分类目标。

```js
// setTarget (main)
var {firstChild} = Parser.parse('[[category:a]]');
firstChild.setTarget('category:b');
assert.equal(firstChild, '[[category:b]]');
```

</details>

## setSortkey

<details>
	<summary>展开</summary>

**param**: `string` 排序关键字  
设置排序关键字。

```js
// setSortkey (main)
var {firstChild} = Parser.parse('[[category:a]]');
firstChild.setSortkey('b');
assert.equal(firstChild, '[[category:a|b]]');
```

</details>
