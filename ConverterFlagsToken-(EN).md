<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [flags](#flags)
- [Methods](#methods)
	- [getUnknownFlags ✅](#getunknownflags)
	- [getVariantFlags ✅](#getvariantflags)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)
	- [getAllFlags](#getallflags)
	- [getFlagTokens](#getflagtokens)
	- [getEffectiveFlags](#geteffectiveflags)
	- [hasFlag](#hasflag)
	- [hasEffectiveFlag](#haseffectiveflag)
	- [removeFlag](#removeflag)
	- [setFlag](#setflag)
	- [toggleFlag](#toggleflag)

</details>

# Other Languages

- [简体中文](./ConverterFlagsToken)

# Introduction

Flags of language conversion. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## flags

<details>
	<summary>Expand</summary>

**type**: `Set<string>`  
All conversion flags.

```js
// flags (main)
var flags = Parser.parse("-{H|}-").querySelector("converter-flags");
assert.deepStrictEqual(flags.flags, new Set(["H"]));
flags.flags = new Set(["R"]);
assert.equal(flags, "R");
```

</details>

# Methods

## getUnknownFlags

<details>
	<summary>✅ Expand</summary>

**returns**: `Set<string>`  
Get unknown conversion flags.

```js
// getUnknownFlags
var flags = Parser.parse("-{{{{a}}}|}-").querySelector("converter-flags");
assert.deepStrictEqual(flags.getUnknownFlags(), new Set(["{{{a}}}"]));
```

</details>

## getVariantFlags

<details>
	<summary>✅ Expand</summary>

**returns**: `Set<string>`  
Get conversion flags of language variants.

```js
// getVariantFlags
var flags = Parser.parse("-{zh-cn|}-").querySelector("converter-flags");
assert.deepStrictEqual(flags.getVariantFlags(), new Set(["zh-cn"]));
```

</details>

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var flags = Parser.parse("-{h|}-").querySelector("converter-flags");
assert.deepStrictEqual(flags.lint(), [
	{
		rule: "no-ignored",
		severity: "error",
		message: "invalid conversion flag",
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 3,
		endIndex: 3,
		fix: {
			range: [2, 3],
			text: "H",
			desc: "uppercase",
		},
	},
]);
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var flags = Parser.parse("-{}-").querySelector("converter-flags");
assert.deepStrictEqual(flags.cloneNode(), flags);
```

</details>

## getAllFlags

<details>
	<summary>Expand</summary>

**returns**: `Set<string>`  
Get all conversion flags.

```js
// getAllFlags (main)
var flags = Parser.parse("-{A|}-").querySelector("converter-flags");
assert.deepStrictEqual(flags.getAllFlags(), new Set(["A"]));
```

</details>

## getFlagTokens

<details>
	<summary>Expand</summary>

**param**: `string` conversion flag  
**returns**: [`Token[]`](./Token-%28EN%29)  
Get conversion flag tokens.

```js
// getFlagTokens (main)
var flags = Parser.parse("-{A|}-").querySelector("converter-flags");
assert.deepStrictEqual(flags.getFlagTokens("A"), [flags.firstChild]);
```

</details>

## getEffectiveFlags

<details>
	<summary>Expand</summary>

**returns**: `Set<string>`  
Get effective conversion flags.

```js
// getEffectiveFlags (main)
var flags = Parser.parse("-{}-").querySelector("converter-flags");
assert.deepStrictEqual(flags.getEffectiveFlags(), new Set(["S"]));
```

</details>

## hasFlag

<details>
	<summary>Expand</summary>

**param**: `string` conversion flag  
**returns**: `boolean`  
Whether it has a specific conversion flag.

```js
// hasFlag (main)
var flags = Parser.parse("-{R|}-").querySelector("converter-flags");
assert.ok(flags.hasFlag("R"));
flags.firstChild.replaceChildren("H");
assert.ok(!flags.hasFlag("R"));
assert.ok(flags.hasFlag("H"));
```

</details>

## hasEffectiveFlag

<details>
	<summary>Expand</summary>

**param**: `string` conversion flag  
**returns**: `boolean`  
Whether it has a specific effective conversion flag.

```js
// hasEffectiveFlag (main)
var flags = Parser.parse("-{}-").querySelector("converter-flags");
assert.ok(flags.hasEffectiveFlag("S"));
```

</details>

## removeFlag

<details>
	<summary>Expand</summary>

**param**: `string` conversion flag  
Remove a specific conversion flag.

```js
// removeFlag (main)
var flags = Parser.parse("-{R|}-").querySelector("converter-flags");
flags.removeFlag("R");
assert.equal(flags, "");
```

</details>

## setFlag

<details>
	<summary>Expand</summary>

**param**: `string` conversion flag  
Add a specific conversion flag.

```js
// setFlag (main)
var flags = Parser.parse("-{}-").querySelector("converter-flags");
flags.setFlag("R");
assert.equal(flags, "R");
```

</details>

## toggleFlag

<details>
	<summary>Expand</summary>

**param**: `string` conversion flag  
Toggle a specific conversion flag.

```js
// toggleFlag (main)
var flags = Parser.parse("-{R|}-").querySelector("converter-flags");
flags.toggleFlag("R");
flags.toggleFlag("D");
assert.equal(flags, "D");
```

</details>
