- [简介](#简介)
- [Properties](#properties)
	- [从 TagPairToken 继承的属性](#从-tagpairtoken-继承的属性)
	- [innerText ✅](#innertext)
- [Methods](#methods)
	- [从 TagPairToken 继承的方法](#从-tagpairtoken-继承的方法)
	- [cloneNode](#clonenode)
	- [lint ✅](#lint)
	- [removeAttr](#removeattr)
	- [setText](#settext)

# Other Languages

- [English](./IncludeToken-%28EN%29)

# 简介

非嵌入时为被`<includeonly>`和`</includeonly>`包裹的内容，嵌入时为被`<noinclude>`和`</noinclude>`包裹的内容。这个类继承了 [TagPairToken](./TagPairToken) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## 从 [TagPairToken](./TagPairToken) 继承的属性

- [closed ✅](./TagPairToken#closed)
- [name ✅](./TagPairToken#name)
- [selfClosing ✅](./TagPairToken#selfclosing)

## innerText

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
标签内的文本内容。

```js
// innerText (main)
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
firstChild.innerText = 'b';
assert.equal(firstChild, '<includeonly>b</includeonly>');
firstChild.innerText = undefined;
assert.equal(firstChild, '<includeonly/>');
```

</details>

# Methods

## 从 [TagPairToken](./TagPairToken) 继承的方法

- [print 🌐](./TagPairToken#print)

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

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

```js
// lint
var {firstChild} = Parser.parse('<includeonly name=a></includeonly>');
assert.equal(firstChild, '<includeonly name=a></includeonly>');
assert.deepStrictEqual(firstChild.lint(), [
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
]);
({firstChild} = Parser.parse('<includeonly>a'));
assert.equal(firstChild, '<includeonly>a');
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: 'unclosed-comment',
		severity: 'warning',
		message: 'unclosed <includeonly>',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
		suggestions: [
			{
				desc: 'close',
				range: [14, 14],
				text: '</includeonly>',
			},
		],
	},
]);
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

## setText

<details>
	<summary>展开</summary>

**param**: `string` 新文本  
设置标签内的文本内容。

```js
// setText (main)
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
firstChild.setText('b');
assert.equal(firstChild, '<includeonly>b</includeonly>');
```

</details>
