- [Introduction](#introduction)
- [Properties](#properties)
	- [type ✅](#type)
	- [innerText](#innertext)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)
	- [setTarget](#settarget)
	- [setFragment](#setfragment)
	- [setLinkText](#setlinktext)

# Other Languages

- [简体中文](./RedirectTargetToken)

# Introduction

The target of redirect. RedirectTargetToken inherits all the properties and methods of the [LinkBaseToken](./LinkBaseToken-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## type

<details>
	<summary>✅ Expand</summary>

**type**: `'redirect-target'`  

```js
// type
var {firstChild: {lastChild}} = Parser.parse('#redirect [[a]]');
assert.equal(lastChild, '[[a]]');
assert.strictEqual(lastChild.type, 'redirect-target');
```

</details>

## innerText

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**type**: `string`  
Link text, read-only.

```js
// innerText (main)
var {firstChild: {lastChild}} = Parser.parse('#redirect [[a_b#a_b|b]]');
assert.equal(lastChild, '[[a_b#a_b|b]]');
assert.strictEqual(lastChild.innerText, 'A b#a_b');
```

</details>

# Methods

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var {firstChild: {lastChild}} = Parser.parse('#redirect [[a|b]]');
assert.equal(lastChild, '[[a|b]]');
assert.deepStrictEqual(lastChild.lint(), [
	{
		rule: 'no-ignored',
		severity: 'error',
		message: 'useless link text',
		startLine: 0,
		startCol: 13,
		startIndex: 13,
		endLine: 0,
		endCol: 15,
		endIndex: 15,
		fix: {
			range: [13, 15],
			text: '',
			desc: 'remove',
		},
	},
]);
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**param**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {firstChild: {lastChild}} = Parser.parse('#redirect [[a|b]]');
assert.equal(lastChild, '[[a|b]]');
assert.deepStrictEqual(lastChild.cloneNode(), lastChild);
```

</details>

## setTarget

<details>
	<summary>Expand</summary>

**param**: `string`  
Set the target page name.

```js
// setTarget (main)
var {firstChild: {lastChild}} = Parser.parse('#redirect [[a]]');
assert.equal(lastChild, '[[a]]');
lastChild.setTarget('b');
assert.equal(lastChild, '[[b]]');
lastChild.setTarget('category:c');
assert.equal(lastChild, '[[category:c]]');
```

</details>

## setFragment

<details>
	<summary>Expand</summary>

**param**: `string`  
Set fragment.

```js
// setFragment (main)
var {firstChild: {lastChild}} = Parser.parse('#redirect [[a#a]]');
assert.equal(lastChild, '[[a#a]]');
lastChild.setFragment();
// this method will normalize the target page name
assert.equal(lastChild, '[[A]]');
lastChild.setFragment('b');
assert.equal(lastChild, '[[A#b]]');
```

</details>

## setLinkText

<details>
	<summary>Expand</summary>

**param**: `string`  
Remove the useless displayed link text.

```js
// setLinkText (main)
var {firstChild: {lastChild}} = Parser.parse('#redirect [[a|b]]');
assert.equal(lastChild, '[[a|b]]');
lastChild.setLinkText();
assert.equal(lastChild, '[[a]]');
```

</details>
