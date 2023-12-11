- [Introduction](#introduction)
- [Properties](#properties)
	- [innerText](#innertext)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [setLinkText](#setlinktext)

# Other Languages

- [简体中文](./ExtLinkToken)

# Introduction

External link wrapped by `[]`. This class mixes the properties and methods of the [MagicLinkToken](./MagicLinkToken-%28EN%29) class.

All of the following properties and methods are not available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## innerText

<details>
    <summary>Expand</summary>

**type**: `string`  
Display text of the external link.

```js
// innerText
var {firstChild, lastChild} = Parser.parse('[//a][//b bb]');
assert.equal(firstChild, '[//a]');
assert.equal(lastChild, '[//b bb]');
assert.strictEqual(firstChild.innerText, '[1]');
assert.strictEqual(lastChild.innerText, 'bb');
firstChild.innerText = 'a';
assert.equal(firstChild, '[//a a]');
```

</details>

# Methods

## cloneNode

<details>
    <summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode
var {firstChild} = Parser.parse('[//a b]');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setLinkText

<details>
    <summary>Expand</summary>

**param**: `string` display text  
Set the display text of the external link.

```js
// setLinkText
var {firstChild} = Parser.parse('[//a]');
firstChild.setLinkText('a');
assert.equal(firstChild, '[//a a]');
```

</details>
