<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [从 LinkBaseToken 继承的属性](#从-linkbasetoken-继承的属性)
	- [innerText ✅](#innertext)
	- [selfLink](#selflink)
	- [type ✅](#type)
- [Methods](#methods)
	- [从 LinkBaseToken 继承的方法](#从-linkbasetoken-继承的方法)
	- [asSelfLink](#asselflink)
	- [lint ✅](#lint)
	- [pipeTrick](#pipetrick)
	- [setLangLink](#setlanglink)

</details>

# Other Languages

- [English](./LinkToken-%28EN%29)

# 简介

内链，包括跨维基链接。这个类继承了 [LinkBaseToken](./LinkBaseToken) 类的全部属性和方法。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## 从 [LinkBaseToken](./LinkBaseToken) 继承的属性

- [fragment 🌐](./LinkBaseToken#fragment)
- [interwiki](./LinkBaseToken#interwiki)
- [link ✅](./LinkBaseToken#link)
- [name ✅](./LinkBaseToken#name)

## innerText

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
链接显示文字。在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中为只读属性。

```js
// innerText
var {firstChild, lastChild} = Parser.parse("[[ : %3f ]][[b| c ]]");
assert.equal(firstChild, "[[ : %3f ]]");
assert.equal(lastChild, "[[b| c ]]");
assert.strictEqual(firstChild.innerText, " ? ");
assert.strictEqual(lastChild.innerText, " c ");
```

```js
// innerText (main)
var {firstChild} = Parser.parse("[[ a ]]");
firstChild.innerText = "b";
assert.equal(firstChild, "[[ a |b]]");
firstChild.innerText = undefined;
assert.equal(firstChild, "[[ a ]]");
```

</details>

## selfLink

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否链接到自身。

```js
// selfLink (main)
var {firstChild} = Parser.parse("[[a#a]]");
assert.ok(!firstChild.selfLink);
firstChild.selfLink = true;
assert.equal(firstChild, "[[#a]]");
assert.ok(!Parser.parse("[[#]]").firstChild.selfLink);
```

</details>

## type

<details>
	<summary>✅ 展开</summary>

**type**: `'link'`  

```js
// type
var {firstChild} = Parser.parse("[[:category:a]]");
assert.strictEqual(firstChild.type, "link");
```

</details>

# Methods

## 从 [LinkBaseToken](./LinkBaseToken) 继承的方法

- [cloneNode](./LinkBaseToken#clonenode)
- [json 🌐](./LinkBaseToken#json)
- [print 🌐](./LinkBaseToken#print)
- [setFragment](./LinkBaseToken#setfragment)
- [setLinkText](./LinkBaseToken#setlinktext)
- [setTarget](./LinkBaseToken#settarget)
- [toHtml](./LinkBaseToken#tohtml)

## asSelfLink

<details>
	<summary>展开</summary>

**param**: `string` 新的fragment（可选）  
修改为到自身的链接。

```js
// asSelfLink (main)
var {firstChild} = Parser.parse("[[a#b]]");
firstChild.asSelfLink();
assert.equal(firstChild, "[[#b]]");
firstChild.asSelfLink("[");
assert.equal(firstChild, "[[#%5B]]");
```

</details>

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

```js
// lint
var link = Parser.parse("[//a [[b]]]").querySelector("link");
assert.equal(link, "[[b]]");
assert.deepStrictEqual(link.lint(), [
	{
		rule: "nested-link",
		severity: "error",
		message: "internal link in an external link",
		startLine: 0,
		startCol: 5,
		startIndex: 5,
		endLine: 0,
		endCol: 10,
		endIndex: 10,
		fix: {
			desc: "delink",
			range: [5, 10],
			text: "b",
		},
	},
]);
```

</details>

## pipeTrick

<details>
	<summary>展开</summary>

自动生成管道符后的链接文字。

```js
// pipeTrick (main)
var {firstChild} = Parser.parse("[[:file: a  (a)]]");
firstChild.pipeTrick();
assert.equal(firstChild, "[[:file: a  (a)| a ]]");
({firstChild} = Parser.parse("[[:user: b  （b）]]"));
firstChild.pipeTrick();
assert.equal(firstChild, "[[:user: b  （b）| b ]]");
({firstChild} = Parser.parse("[[:talk: c (c), c]]"));
firstChild.pipeTrick();
assert.equal(firstChild, "[[:talk: c (c), c| c]]");
({firstChild} = Parser.parse("[[:help: d  (d) ]]"));
firstChild.pipeTrick();
assert.equal(firstChild, "[[:help: d  (d) | d  (d) ]]");
({firstChild} = Parser.parse("[[ project: e  （e） ]]"));
firstChild.pipeTrick();
assert.equal(firstChild, "[[ project: e  （e） | e  （e） ]]");
```

</details>

## setLangLink

<details>
	<summary>展开</summary>

**param**: `string` 跨语言前缀  
**param**: `string` 跨语言链接目标  
设置跨语言链接。

```js
// setLangLink (main)
var firstChild;
Parser.getConfig();
Parser.config.interwiki = ["en"];
({firstChild} = Parser.parse("[[a]]"));
firstChild.setLangLink("en", "b#c");
assert.equal(firstChild, "[[en:b#c]]");
firstChild.setLangLink("en", ":file:d");
assert.equal(firstChild, "[[en:file:d]]");
```

</details>
