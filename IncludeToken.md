<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [name ✅](#name)
	- [closed ✅](#closed)
	- [selfClosing ✅](#selfclosing)
	- [innerText ✅](#innertext)
	- [hidden](#hidden)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)
	- [removeAttr](#removeattr)

</details>

# Other Languages

- [English](./IncludeToken-%28EN%29)

# 简介

非嵌入时为被`<includeonly>`和`</includeonly>`包裹的内容，嵌入时为被`<noinclude>`和`</noinclude>`包裹的内容。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
标签名，只读。

```js
// name
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert.strictEqual(firstChild.name, 'includeonly');
```

</details>

## closed

<details>
	<summary>✅ 展开</summary>

**type**: `boolean`  
是否闭合。

```js
// closed
var {firstChild} = Parser.parse('<includeonly>a');
assert.equal(firstChild, '<includeonly>a');
assert.ok(!firstChild.closed);
firstChild.closed = true;
assert.equal(firstChild, '<includeonly>a</includeonly>');
```

</details>

## selfClosing

<details>
	<summary>✅ 展开</summary>

**type**: `boolean`  
是否自封闭。

```js
// selfClosing
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert.ok(!firstChild.selfClosing);
firstChild.selfClosing = true;
assert.equal(firstChild, '<includeonly/>');
```

</details>

## innerText

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
内部 wikitext。

```js
// innerText
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert.strictEqual(firstChild.innerText, 'a');
```

```js
// innerText (main)
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
firstChild.innerText = 'b';
assert.equal(firstChild, '<includeonly>b</includeonly>');
```

</details>

## hidden

<details>
	<summary>展开</summary>

**type**: `true`  
IncludeToken 不可见，只读。

```js
// hidden (main)
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert.ok(firstChild.hidden);
```

</details>

# Methods

## lint

<details>
	<summary>✅ 展开</summary>

*加入的版本：1.3.2*

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

```js
// lint
var include = Parser.parse('<includeonly name=a>a');
assert.equal(include, '<includeonly name=a>a');
assert.deepStrictEqual(include.lint(), [
	{
		rule: 'no-ignored',
		severity: 'warning',
		message: 'useless attribute',
		startLine: 0,
		startCol: 12,
		startIndex: 12,
		endLine: 0,
		endCol: 19,
		endIndex: 19,
		suggestions: [
			{
				desc: 'remove',
				range: [12, 19],
				text: '',
			},
		],
	},
	{
		rule: 'unclosed-comment',
		severity: 'error',
		message: 'unclosed <includeonly>',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 21,
		endIndex: 21,
		suggestions: [
			{
				desc: 'close',
				range: [21, 21],
				text: '</includeonly>',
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
var {
	childNodes: [closed, selfClosing, open],
} = Parser.parse('<includeonly>a</includeonly><includeonly/><includeonly>b');
assert.equal(closed, '<includeonly>a</includeonly>');
assert.equal(selfClosing, '<includeonly/>');
assert.equal(open, '<includeonly>b');
assert.deepStrictEqual(closed.cloneNode(), closed);
assert.deepStrictEqual(selfClosing.cloneNode(), selfClosing);
assert.deepStrictEqual(open.cloneNode(), open);
```

</details>

## removeAttr

<details>
	<summary>展开</summary>

清除标签属性。`<includeonly>`标签的属性没有任何效果。

```js
// removeAttr (main)
var {firstChild} = Parser.parse('<includeonly name="a">a</includeonly>');
assert.equal(firstChild, '<includeonly name="a">a</includeonly>');
firstChild.removeAttr();
assert.equal(firstChild, '<includeonly>a</includeonly>');
```

</details>
