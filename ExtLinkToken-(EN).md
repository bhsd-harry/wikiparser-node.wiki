- [Introduction](#introduction)
- [Properties](#properties)
	- [innerText](#innertext)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [setLinkText](#setlinktext)
	- [toHtml](#tohtml)

# Other Languages

- [简体中文](./ExtLinkToken)

# Introduction

External link wrapped by `[]`. This class mixes the properties and methods of the [MagicLinkToken](./MagicLinkToken-%28EN%29) class, and inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

All of the following properties and methods are not available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## innerText

<details>
	<summary>Expand</summary>

**type**: `string`  
Display text of the external link.

```js
// innerText (main)
var {firstChild, lastChild} = Parser.parse("[//a][//b bb]");
assert.equal(firstChild, "[//a]");
assert.equal(lastChild, "[//b bb]");
assert.strictEqual(firstChild.innerText, "[1]");
assert.strictEqual(lastChild.innerText, "bb");
firstChild.innerText = "a";
assert.equal(firstChild, "[//a a]");
```

</details>

# Methods

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {firstChild} = Parser.parse("[//a b]");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setLinkText

<details>
	<summary>Expand</summary>

**param**: `string` display text  
Set the display text of the external link.

```js
// setLinkText (main)
var {firstChild} = Parser.parse("[//a]");
firstChild.setLinkText("a");
assert.equal(firstChild, "[//a a]");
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
var root = Parser.parse("[//a][news:b b ]");
root.type = "plain";
assert.strictEqual(
	root.toHtml(),
	'<a rel="nofollow" class="external autonumber" href="https://a/">[1]</a>'
	+ '<a rel="nofollow" class="external text" href="news:b">b </a>',
);
root = Parser.parse("[//a [[b]]c]");
root.type = "plain";
assert.strictEqual(
	root.toHtml(),
	`<a rel="nofollow" class="external text" href="https://a/"></a><a href="/wiki/B" title="B">b</a>c`,
);
```

</details>
