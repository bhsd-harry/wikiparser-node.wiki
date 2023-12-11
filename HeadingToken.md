- [简介](#简介)
- [Properties](#properties)
	- [name](#name)
	- [level](#level)
	- [innerText](#innertext)
- [Methods](#methods)
	- [lint](#lint)
	- [cloneNode](#clonenode)
	- [setLevel](#setlevel)

# Other Languages

- [English](./HeadingToken-%28EN%29)

# 简介

章节标题。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## name

<details>
    <summary>✅ 展开</summary>

**type**: `string`  
字符串格式的标题层级，只读。

```js
// name
var {firstChild} = Parser.parse('==a==');
assert.equal(firstChild, '==a==');
assert.strictEqual(firstChild.name, '2');
```

</details>

## level

<details>
    <summary>✅ 展开</summary>

**type**: `number`  
标题层级，只读。

```js
// name
var {firstChild} = Parser.parse('==a==');
assert.equal(firstChild, '==a==');
assert.strictEqual(firstChild.level, 2);
```

</details>

## innerText

<details>
    <summary>展开</summary>

**type**: `string`  
内部文本。

```js
// innerText
var {firstChild} = Parser.parse('==a==');
assert.equal(firstChild, '==a==');
assert.strictEqual(firstChild.innerText, 'a');
firstChild.innerText = 'b';
assert.equal(firstChild, '==b==');
```

</details>

# Methods

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: `LintError[]`  
报告潜在语法错误。

```js
// lint
var header = Parser.parse(`<p
=a==
>`).querySelector('heading');
assert.equal(header, '=a==');
assert.deepStrictEqual(header.lint(), [
    {
        severity: 'error',
        message: '<h1>',
        startLine: 1,
        startCol: 0,
        startIndex: 3,
        endLine: 1,
        endCol: 4,
        endIndex: 7,
        excerpt: '=a==',
    },
    {
        severity: 'error',
        message: 'unbalanced "=" in a section header',
        startLine: 1,
        startCol: 0,
        startIndex: 3,
        endLine: 1,
        endCol: 4,
        endIndex: 7,
        excerpt: '=a==',
    },
    {
        severity: 'error',
        message: 'section header in a HTML tag',
        startLine: 1,
        startCol: 0,
        startIndex: 3,
        endLine: 1,
        endCol: 4,
        endIndex: 7,
        excerpt: '=a==',
    },
])
```

</details>

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode
var {firstChild} = Parser.parse('==a==');
assert.equal(firstChild, '==a==');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setLevel

<details>
	<summary>展开</summary>

**param**: `number` 标题层级  
设置标题层级。

```js
// setLevel
var {firstChild} = Parser.parse('==a==');
assert.equal(firstChild, '==a==');
firstChild.setLevel(3);
assert.equal(firstChild, '===a===');
```

</details>
