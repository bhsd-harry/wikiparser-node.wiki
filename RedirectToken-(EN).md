- [Introduction](#introduction)
- [Properties](#properties)
	- [type ✅](#type)
- [Methods](#methods)
	- [text ✅](#text)
	- [lint ✅](#lint)
	- [print 🌐](#print)
	- [cloneNode](#clonenode)
	- [toHtml](#tohtml)

# Other Languages

- [简体中文](./RedirectToken)

# Introduction

Redirect, which is always at the very beginning of a page. RedirectToken inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.

# Properties

## type

<details>
	<summary>✅ Expand</summary>

**type**: `'redirect'`  

```js
// type
var {firstChild} = Parser.parse('#redirect [[a]]');
assert.equal(firstChild, '#redirect [[a]]');
assert.strictEqual(firstChild.type, 'redirect');
```

</details>

# Methods

## text

<details>
	<summary>✅ Expand</summary>

**returns**: `string`  
Redirect is invisible.

```js
// text
var {firstChild} = Parser.parse('#redirect [[a]]');
assert.strictEqual(firstChild.text(), '');
```

</details>

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var {firstChild} = Parser.parse('#redirect [[a|b]]');
assert.equal(firstChild, '#redirect [[a|b]]');
assert.deepStrictEqual(firstChild.lint(), [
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

## print

<details>
	<summary>🌐 Expand</summary>

**returns**: `string`  
Output in HTML format.

```js
// print
var {firstChild} = Parser.parse('\n#redirect [[a]]\n');
assert.equal(
	firstChild.print(),
	`<span class="wpb-redirect">
<span class="wpb-redirect-syntax">#redirect </span><span class="wpb-redirect-target">[[<span class="wpb-link-target">a</span>]]</span>
</span>`,
);
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**param**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {firstChild} = Parser.parse('#redirect [[a|b]]');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## toHtml

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**returns**: `string`  
Convert to HTML.

```js
// toHtml (main)
var {firstChild} = Parser.parse('#redirect [[a#b|c]]');
assert.strictEqual(
	firstChild.toHtml(),
	`<ul class="redirectText"><li><a href="/wiki/A#b" title="A">A#b</a></li></ul>`,
);
```

</details>
