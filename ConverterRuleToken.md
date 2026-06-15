<details>
	<summary>目录</summary>

- [简介](#简介)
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

- [English](./ConverterRuleToken-%28EN%29)

# 简介

单条转换规则。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## variant

<details>
	<summary>🌐 展开</summary>

**type**: `string`  
语言变体。在 [Browser](./Home#browser-compatible) 版本中为只读属性。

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
	<summary>展开</summary>

**type**: `boolean`  
是否是单向转换。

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
	<summary>展开</summary>

**type**: `boolean`  
是否是双向转换。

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
	<summary>🌐 展开</summary>

将语法树保存为 JSON。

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
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var rule = Parser.parse("-{繁體=>zh-hans:繁体}-").querySelector("converter-rule");
assert.deepStrictEqual(rule.cloneNode(), rule);
```

</details>

## noConvert

<details>
	<summary>展开</summary>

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
	<summary>展开</summary>

**param**: `string` 转换目标  
设置转换目标。

```js
// setTo (main)
var rule = Parser.parse("-{繁體=>zh-hans:繁體}-").querySelector("converter-rule");
rule.setTo("繁体");
assert.equal(rule, "繁體=>zh-hans:繁体");
```

</details>

## setVariant

<details>
	<summary>展开</summary>

**param**: `string` 语言变体  
设置语言变体。

```js
// setVariant (main)
var rule = Parser.parse("-{繁體=>zh-hans:繁體}-").querySelector("converter-rule");
rule.setVariant("zh-cn");
assert.equal(rule, "繁體=>zh-cn:繁體");
```

</details>

## setFrom

<details>
	<summary>展开</summary>

**param**: `string` 转换原文  
设置转换原文。

```js
// setFrom (main)
var rule = Parser.parse("-{繁體=>zh-hans:繁体}-").querySelector("converter-rule");
rule.setFrom("正體");
assert.equal(rule, "正體=>zh-hans:繁体");
```

</details>

## makeUnidirectional

<details>
	<summary>展开</summary>

**param**: `string` 转换原文  
[setFrom](#setfrom) 方法的別名。

</details>

## makeBidirectional

<details>
	<summary>展开</summary>

修改为双向转换。

```js
// makeBidirectional (main)
var rule = Parser.parse("-{繁體=>zh-hans:繁体}-").querySelector("converter-rule");
rule.makeBidirectional();
assert.equal(rule, "zh-hans:繁体");
```

</details>
