- [Introduction](#introduction)
- [Properties](#properties)
	- [Inherited properties from LinkBaseToken](#inherited-properties-from-linkbasetoken)
	- [innerText](#innertext)
	- [type ✅](#type)
- [Methods](#methods)
	- [Inherited methods from LinkBaseToken](#inherited-methods-from-linkbasetoken)
	- [lint ✅](#lint)
	- [setLinkText](#setlinktext)
	- [setTarget](#settarget)

# Other Languages

- [简体中文](./RedirectTargetToken)

# Introduction

The target of redirect. This class inherits all the properties and methods of the [LinkBaseToken](./LinkBaseToken-%28EN%29) class.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## Inherited properties from [LinkBaseToken](./LinkBaseToken-%28EN%29)

- [fragment 🌐](./LinkBaseToken-%28EN%29#fragment)
- [interwiki](./LinkBaseToken-%28EN%29#interwiki)
- [link ✅](./LinkBaseToken-%28EN%29#link)
- [name ✅](./LinkBaseToken-%28EN%29#name)

## innerText

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**type**: `string`  
Link text, read-only.

```js
// innerText (main)
var {firstChild: {lastChild}} = Parser.parse("#redirect [[: a_b#a_b|b]]");
assert.equal(lastChild, "[[: a_b#a_b|b]]");
assert.strictEqual(lastChild.innerText, "A b#a_b");
```

</details>

## type

<details>
	<summary>✅ Expand</summary>

**type**: `'redirect-target'`  

```js
// type
var {firstChild: {lastChild}} = Parser.parse("#redirect [[a]]");
assert.equal(lastChild, "[[a]]");
assert.strictEqual(lastChild.type, "redirect-target");
```

</details>

# Methods

## Inherited methods from [LinkBaseToken](./LinkBaseToken-%28EN%29)

- [cloneNode](./LinkBaseToken-%28EN%29#clonenode)
- [json 🌐](./LinkBaseToken-%28EN%29#json)
- [print 🌐](./LinkBaseToken-%28EN%29#print)
- [setFragment](./LinkBaseToken-%28EN%29#setfragment)
- [toHtml](./LinkBaseToken-%28EN%29#tohtml)

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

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
	<summary>Expand</summary>

Remove the useless displayed link text.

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
	<summary>Expand</summary>

**param**: `string` new target page name  
Set the target page name.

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
