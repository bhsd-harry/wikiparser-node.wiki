- [Introduction](#introduction)
- [Properties](#properties)
	- [type ✅](#type)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [lint ✅](#lint)

# Other Languages

- [简体中文](./SyntaxToken)

# Introduction

All kinds of special syntax. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## type

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Type of the token.

```js
// type
var {firstChild: {firstChild}} = Parser.parse("#redirect [[a]]"),
	lastChild;
assert.equal(firstChild, "#redirect ");
assert.strictEqual(firstChild.type, "redirect-syntax");

({firstChild: {firstChild}} = Parser.parse("{{uc:a}}"));
assert.equal(firstChild, "uc");
assert.strictEqual(firstChild.type, "magic-word-name");

({firstChild: {firstChild}} = Parser.parse("{|"));
assert.equal(firstChild, "{|");
assert.strictEqual(firstChild.type, "table-syntax");

({firstChild: {lastChild}} = Parser.parse("==a== "));
assert.equal(lastChild, " ");
assert.strictEqual(lastChild.type, "heading-trail");

({firstChild: {firstChild}} = Parser.parse("<translate nowrap></translate>"));
assert.equal(firstChild, " nowrap");
assert.strictEqual(firstChild.type, "translate-attr");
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
var {firstChild: {firstChild}} = Parser.parse("{|");
assert.equal(firstChild, "{|");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var {firstChild: {firstChild}} = Parser.parse("{|\n|}");
assert.equal(firstChild, "{|");
assert.deepStrictEqual(firstChild.lint(), []);
```

</details>
