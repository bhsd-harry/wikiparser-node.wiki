- [简介](#简介)
- [Properties](#properties)
	- [closed ✅](#closed)
	- [innerText ✅](#innertext)
	- [hidden](#hidden)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)

# Other Languages

- [English](./CommentToken-%28EN%29)

# 简介

HTML 注释。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## closed

<details>
	<summary>✅ 展开</summary>

**type**: `boolean`  
是否闭合。

```js
// closed
var {firstChild} = Parser.parse('<!--');
assert.equal(firstChild, '<!--');
assert.ok(!firstChild.closed);
firstChild.closed = true;
assert.equal(firstChild, '<!---->');
```

</details>

## innerText

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
内部 wikitext。

```js
// innerText
var {firstChild} = Parser.parse('<!--a-->');
assert.equal(firstChild, '<!--a-->');
assert.strictEqual(firstChild.innerText, 'a');
```

```js
// innerText (main)
var {firstChild} = Parser.parse('<!--a-->');
firstChild.innerText = 'b';
assert.equal(firstChild, '<!--b-->');
```

</details>

## hidden

<details>
	<summary>展开</summary>

**type**: `true`  
CommentToken 不可见，只读。

```js
// hidden (main)
var {firstChild} = Parser.parse('<!--a-->');
assert.equal(firstChild, '<!--a-->');
assert.ok(firstChild.hidden);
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
var {firstChild} = Parser.parse('<!--');
assert.equal(firstChild, '<!--');
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: 'unclosed-comment',
		severity: 'warning',
		message: 'unclosed HTML comment',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 4,
		endIndex: 4,
		suggestions: [
			{
				range: [4, 4],
				text: '-->',
				desc: 'close',
			},
		],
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
var {firstChild, lastChild} = Parser.parse('<!--a--><!--b'),
	closed = firstChild.cloneNode(),
	open = lastChild.cloneNode();
assert.equal(firstChild, '<!--a-->');
assert.equal(closed, '<!--a-->');
assert.equal(lastChild, '<!--b');
assert.equal(open, '<!--b');
assert.deepStrictEqual(closed, firstChild);
assert.deepStrictEqual(open, lastChild);
```

</details>
