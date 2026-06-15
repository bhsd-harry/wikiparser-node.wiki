<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [variant 🌐](#variant)
	- [unidirectional](#unidirectional)
	- [bidirectional](#bidirectional)
- [Methods](#methods)
	- [json 🌐](#json)
	- [cloneNode](#clonenode)
	- [noConvert](#noconvert)
	- [setTo](#setto)
	- [setVariant](#setvariant)
	- [setFrom](#setfrom)
	- [makeUnidirectional](#makeunidirectional)
	- [makeBidirectional](#makebidirectional)

</details>

# Other Languages

- [简体中文](./ConverterRuleToken)

# Introduction

A single conversion rule. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## variant

<details>
	<summary>🌐 Expand</summary>

**type**: `string`  
The language variant. Read-only in the [Browser](./Home-%28EN%29#browser-compatible) version.

```js
// variant (print)
var rule = Parser.parse("-{繁體=>zh-hans:繁体}-").querySelector("converter-rule");
assert.strictEqual(rule.variant, "zh-hans");
```

```js
// variant (main)
var rule = Parser.parse("-{繁體=>zh-hans:繁体}-").querySelector("converter-rule");
rule.variant = "zh-hant";
assert.equal(rule, "繁體=>zh-hant:繁体");
```

</details>

## unidirectional

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether it is a unidirectional conversion.

```js
// unidirectional (main)
var rule = Parser.parse("-{繁體=>zh-hans:繁体}-").querySelector("converter-rule");
assert.ok(rule.unidirectional);
rule.unidirectional = false;
assert.equal(rule, "zh-hans:繁体");
```

</details>

## bidirectional

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether it is a bidirectional conversion.

```js
// bidirectional (main)
var rule = Parser.parse("-{繁體=>zh-hans:繁体}-").querySelector("converter-rule");
assert.ok(!rule.bidirectional);
rule.bidirectional = true;
assert.equal(rule, "zh-hans:繁体");
```

</details>

# Methods

## json

<details>
	<summary>🌐 Expand</summary>

Save the syntax tree as JSON.

```js
// json (print)
var rule = Parser.parse("-{a}-").querySelector("converter-rule");
assert.equal(rule, "a");
assert.deepStrictEqual(rule.json(), {
	range: [2, 3],
	type: "converter-rule",
	variant: "",
	childNodes: [
		{
			range: [2, 3],
			type: "converter-rule-to",
			childNodes: [
				{
					range: [2, 3],
					data: "a",
				},
			],
		},
	],
});
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var rule = Parser.parse("-{繁體=>zh-hans:繁体}-").querySelector("converter-rule");
assert.deepStrictEqual(rule.cloneNode(), rule);
```

</details>

## noConvert

<details>
	<summary>Expand</summary>

修改为不转换。

```js
// noConvert (main)
var rule = Parser.parse("-{繁體=>zh-hans:繁體}-").querySelector("converter-rule");
rule.noConvert();
assert.equal(rule, "繁體");
```

</details>

## setTo

<details>
	<summary>Expand</summary>

**param**: `string` target of conversion  
Set the target of conversion.

```js
// setTo (main)
var rule = Parser.parse("-{繁體=>zh-hans:繁體}-").querySelector("converter-rule");
rule.setTo("繁体");
assert.equal(rule, "繁體=>zh-hans:繁体");
```

</details>

## setVariant

<details>
	<summary>Expand</summary>

**param**: `string` language variant  
Set the language variant.

```js
// setVariant (main)
var rule = Parser.parse("-{繁體=>zh-hans:繁體}-").querySelector("converter-rule");
rule.setVariant("zh-cn");
assert.equal(rule, "繁體=>zh-cn:繁體");
```

</details>

## setFrom

<details>
	<summary>Expand</summary>

**param**: `string` source of conversion  
Set the source of conversion.

```js
// setFrom (main)
var rule = Parser.parse("-{繁體=>zh-hans:繁体}-").querySelector("converter-rule");
rule.setFrom("正體");
assert.equal(rule, "正體=>zh-hans:繁体");
```

</details>

## makeUnidirectional

<details>
	<summary>Expand</summary>

**param**: `string` source of conversion  
Alias for [setFrom](#setfrom) method.

</details>

## makeBidirectional

<details>
	<summary>Expand</summary>

Change to bidirectional conversion.

```js
// makeBidirectional (main)
var rule = Parser.parse("-{繁體=>zh-hans:繁体}-").querySelector("converter-rule");
rule.makeBidirectional();
assert.equal(rule, "zh-hans:繁体");
```

</details>
