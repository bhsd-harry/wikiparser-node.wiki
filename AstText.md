<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [type ✅](#type)
	- [data ✅](#data)
	- [length](#length)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [print 🌐](#print)
	- [replaceData](#replacedata)
	- [cloneNode](#clonenode)
	- [appendData](#appenddata)
	- [deleteData](#deletedata)
	- [insertData](#insertdata)
	- [substringData](#substringdata)
	- [splitText](#splittext)
	- [escape](#escape)

</details>

# Other Languages

- [English](./AstText-%28EN%29)

# 简介

纯文本节点，继承了 [AstNode](./AstNode) 的属性和方法。仿照 [Text](https://developer.mozilla.org/en-US/docs/Web/API/Text) 类设计，属性和方法也和 Text 类非常相似。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## type

<details>
	<summary>✅ 展开</summary>

**type**: `'text'`  
只读。反过来 `type: 'text'` 也一定对应纯文本节点。

```js
// type
var {firstChild} = Parser.parse('a');
assert.strictEqual(firstChild.type, 'text');
```

</details>

## data

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
文本内容，只读。

```js
// data
var {firstChild} = Parser.parse('a');
assert.strictEqual(firstChild.data, 'a');
```

</details>

## length

<details>
	<summary>展开</summary>

**type**: `number`  
文本长度，只读。

```js
// length (main)
var {firstChild} = Parser.parse('a');
assert.strictEqual(firstChild.length, 1);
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
var {firstChild} = Parser.parse('{{[[<div');
assert.equal(firstChild, '{{[[<div');
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: 'lonely-bracket',
		severity: 'error',
		message: 'lonely "{"',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 2,
		endIndex: 2,
	},
	{
		rule: 'lonely-bracket',
		severity: 'error',
		message: 'lonely "["',
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 4,
		endIndex: 4,
	},
	{
		rule: 'tag-like',
		severity: 'warning',
		message: 'lonely "<"',
		startLine: 0,
		startCol: 4,
		startIndex: 4,
		endLine: 0,
		endCol: 8,
		endIndex: 8,
		suggestions: [
			{
				desc: 'escape',
				range: [4, 5],
				text: '&lt;',
			},
		],
	},
]);
```

</details>

## print

<details>
	<summary>🌐 展开</summary>

以 HTML 格式打印。

```js
// print
var {firstChild} = Parser.parse('&<>');
assert.equal(firstChild.print(), '&amp;&lt;&gt;');
```

</details>

## replaceData

<details>
	<summary>✅ 展开</summary>

**param**: `string` 替换的字符串  
替换字符串。

```js
// replaceData
var {firstChild} = Parser.parse('a');
firstChild.replaceData('b');
assert.equal(firstChild, 'b');
```

</details>

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
拷贝节点。

```js
// cloneNode (main)
var {firstChild} = Parser.parse('a');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## appendData

<details>
	<summary>展开</summary>

**param**: `string` 添加的字符串  
在后方添加字符串。

```js
// appendData (main)
var {firstChild} = Parser.parse('a');
firstChild.appendData('b');
assert.equal(firstChild, 'ab');
```

</details>

## deleteData

<details>
	<summary>展开</summary>

**param**: `number` 起始位置  
**param**: `number` 删减字符数  
删减字符串。

```js
// deleteData (main)
var {firstChild} = Parser.parse('abc');
firstChild.deleteData(1, 1);
assert.equal(firstChild, 'ac');
```

</details>

## insertData

<details>
	<summary>展开</summary>

**param**: `number` 插入位置  
**param**: `string` 待插入的字符串  
插入字符串。

```js
// insertData (main)
var {firstChild} = Parser.parse('ab');
firstChild.insertData(1, 'c');
assert.equal(firstChild, 'acb');
```

</details>

## substringData

<details>
	<summary>展开</summary>

**param**: `number` 起始位置  
**param**: `number` 字符数  
**returns**: `string`  
提取子串。

```js
// substringData (main)
var {firstChild} = Parser.parse('abc');
assert.strictEqual(firstChild.substringData(1, 1), 'b');
```

</details>

## splitText

<details>
	<summary>展开</summary>

**param**: `number` 分裂位置  
将文本子节点分裂为两部分。

```js
// splitText (main)
var {firstChild} = Parser.parse('ab');
firstChild.splitText(1);
assert.equal(firstChild, 'a');
assert.equal(firstChild.nextSibling, 'b');
```

</details>

## escape

<details>
	<summary>展开</summary>

*加入的版本: 1.1.4*

转义 `=`。

```js
// escape (main)
var root = Parser.parse('a=b=');
root.firstChild.escape();
assert.deepStrictEqual(
	root.childNodes.map(String),
	['a', '{{=}}', 'b', '{{=}}'],
);
```

</details>
