- [简介](#简介)
- [Properties](#properties)
	- [从 LinkBaseToken 继承的属性](#从-linkbasetoken-继承的属性)
	- [innerText](#innertext)
	- [type ✅](#type)
- [Methods](#methods)
	- [从 LinkBaseToken 继承的方法](#从-linkbasetoken-继承的方法)
	- [lint ✅](#lint)
	- [setLinkText](#setlinktext)
	- [setTarget](#settarget)

# Other Languages

- [English](./RedirectTargetToken-%28EN%29)

# 简介

重定向目标。这个类继承了 [LinkBaseToken](./LinkBaseToken) 类的全部属性和方法。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## 从 [LinkBaseToken](./LinkBaseToken) 继承的属性

- [fragment 🌐](./LinkBaseToken#fragment)
- [interwiki](./LinkBaseToken#interwiki)
- [link ✅](./LinkBaseToken#link)
- [name ✅](./LinkBaseToken#name)

## innerText

<details>
	<summary>展开</summary>

*加入的版本：1.10.0*

**type**: `string`  
链接文本，只读。

```js
// innerText (main)
var {firstChild: {lastChild}} = Parser.parse("#redirect [[: a_b#a_b|b]]");
assert.equal(lastChild, "[[: a_b#a_b|b]]");
assert.strictEqual(lastChild.innerText, "A b#a_b");
```

</details>

## type

<details>
	<summary>✅ 展开</summary>

**type**: `'redirect-target'`  

```js
// type
var {firstChild: {lastChild}} = Parser.parse("#redirect [[a]]");
assert.equal(lastChild, "[[a]]");
assert.strictEqual(lastChild.type, "redirect-target");
```

</details>

# Methods

## 从 [LinkBaseToken](./LinkBaseToken) 继承的方法

- [cloneNode](./LinkBaseToken#clonenode)
- [json 🌐](./LinkBaseToken#json)
- [print 🌐](./LinkBaseToken#print)
- [setFragment](./LinkBaseToken#setfragment)
- [toHtml](./LinkBaseToken#tohtml)

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

```js
// lint
var {firstChild: {lastChild}} = Parser.parse("#redirect [[a|b]]");
assert.equal(lastChild, "[[a|b]]");
assert.deepStrictEqual(lastChild.lint(), [
	{
		rule: "no-ignored",
		severity: "warning",
		message: "useless link text",
		startLine: 0,
		startCol: 13,
		startIndex: 13,
		endLine: 0,
		endCol: 15,
		endIndex: 15,
		fix: {
			range: [13, 15],
			text: "",
			desc: "remove",
		},
	},
]);
```

</details>

## setLinkText

<details>
	<summary>展开</summary>

移除无效的链接显示文字。

```js
// setLinkText (main)
var {firstChild: {lastChild}} = Parser.parse("#redirect [[a|b]]");
assert.equal(lastChild, "[[a|b]]");
lastChild.setLinkText();
assert.equal(lastChild, "[[a]]");
```

</details>

## setTarget

<details>
	<summary>展开</summary>

**param**: `string` 新的链接目标  
设置链接目标。

```js
// setTarget (main)
var {firstChild: {lastChild}} = Parser.parse("#redirect [[a]]");
assert.equal(lastChild, "[[a]]");
lastChild.setTarget("b");
assert.equal(lastChild, "[[b]]");
lastChild.setTarget(": category : c");
assert.equal(lastChild, "[[: category : c]]");
```

</details>
