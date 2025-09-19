- [Introduction](#introduction)
- [Properties](#properties)
	- [type ✅](#type)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./AtomToken)

# Introduction

This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## type

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Type of the token.

```js
// type
var {firstChild: {firstChild}} = Parser.parse('{{{arg}}}'),
	lastChild, variant, from, to, previousSibling;
assert.equal(firstChild, 'arg');
assert.strictEqual(firstChild.type, 'arg-name');

({firstChild: {firstChild: {lastChild: {firstChild, lastChild}}}} =
	Parser.parse('<p id=value>'));
assert.equal(firstChild, 'id');
assert.equal(lastChild, 'value');
assert.strictEqual(firstChild.type, 'attr-key');
assert.strictEqual(lastChild.type, 'attr-value');

({firstChild: {firstChild: {firstChild}, lastChild}} =
	Parser.parse('-{R|from=>zh-cn:to}-'));
({childNodes: [from, variant, to]} = lastChild);
assert.equal(firstChild, 'R');
assert.equal(from, 'from');
assert.equal(variant, 'zh-cn');
assert.equal(to, 'to');
assert.strictEqual(firstChild.type, 'converter-flag');
assert.strictEqual(from.type, 'converter-rule-from');
assert.strictEqual(variant.type, 'converter-rule-variant');
assert.strictEqual(to.type, 'converter-rule-to');

({firstChild: {firstChild}} = Parser.parse('{{template}}'));
assert.equal(firstChild, 'template');
assert.strictEqual(firstChild.type, 'template-name');

({firstChild: {lastChild}} = Parser.parse('{{#invoke:module|function}}'));
({previousSibling} = lastChild);
assert.equal(lastChild, 'function');
assert.equal(previousSibling, 'module');
assert.strictEqual(lastChild.type, 'invoke-function');
assert.strictEqual(previousSibling.type, 'invoke-module');

({firstChild: {firstChild}} = Parser.parse('[[link]]'));
assert.equal(firstChild, 'link');
assert.strictEqual(firstChild.type, 'link-target');

({
	firstChild: {lastChild: {firstChild}},
} = Parser.parse('<inputbox>break=no</inputbox>'));
assert.equal(firstChild, 'break=no');
assert.strictEqual(firstChild.type, 'param-line');

firstChild.type = 'arg-name';
assert.strictEqual(firstChild.type, 'arg-name');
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
var {firstChild: {firstChild}} = Parser.parse('{{{a}}}');
assert.equal(firstChild, 'a');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>
