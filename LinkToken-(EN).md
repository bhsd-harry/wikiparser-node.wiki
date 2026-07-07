<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [Inherited properties from LinkBaseToken](#inherited-properties-from-linkbasetoken)
	- [innerText ✅](#innertext)
	- [selfLink](#selflink)
	- [type ✅](#type)
- [Methods](#methods)
	- [Inherited methods from LinkBaseToken](#inherited-methods-from-linkbasetoken)
	- [asSelfLink](#asselflink)
	- [lint ✅](#lint)
	- [pipeTrick](#pipetrick)
	- [setLangLink](#setlanglink)

</details>

# Other Languages

- [简体中文](./LinkToken)

# Introduction

Internal link, including interwiki link. This class inherits all the properties and methods of the [LinkBaseToken](./LinkBaseToken-%28EN%29) class.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## Inherited properties from [LinkBaseToken](./LinkBaseToken-%28EN%29)

- [fragment 🌐](./LinkBaseToken-%28EN%29#fragment)
- [interwiki](./LinkBaseToken-%28EN%29#interwiki)
- [link ✅](./LinkBaseToken-%28EN%29#link)
- [name ✅](./LinkBaseToken-%28EN%29#name)

## innerText

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Displayed link text. Read-only in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.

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
	<summary>Expand</summary>

**type**: `boolean`  
Whether the link is a self-link.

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
	<summary>✅ Expand</summary>

**type**: `'link'`  

```js
// type
var {firstChild} = Parser.parse("[[:category:a]]");
assert.strictEqual(firstChild.type, "link");
```

</details>

# Methods

## Inherited methods from [LinkBaseToken](./LinkBaseToken-%28EN%29)

- [cloneNode](./LinkBaseToken-%28EN%29#clonenode)
- [json 🌐](./LinkBaseToken-%28EN%29#json)
- [print 🌐](./LinkBaseToken-%28EN%29#print)
- [setFragment](./LinkBaseToken-%28EN%29#setfragment)
- [setLinkText](./LinkBaseToken-%28EN%29#setlinktext)
- [setTarget](./LinkBaseToken-%28EN%29#settarget)
- [toHtml](./LinkBaseToken-%28EN%29#tohtml)

## asSelfLink

<details>
	<summary>Expand</summary>

**param**: `string` new fragment (optional)  
Convert the link to a self-link.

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
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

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
	<summary>Expand</summary>

Automatically generate the link text after the pipe.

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
	<summary>Expand</summary>

**param**: `string` interlanguage prefix  
**param**: `string` interlanguage link target  
Set inter-language link.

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
