<details>
	<summary>目录</summary>

- [简介](#简介)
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

- [English](./ConverterFlagsToken-%28EN%29)

# 简介

转换类型标记。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## flags

<details>
	<summary>展开</summary>

**type**: `Set<string>`  
所有转换类型标记。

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
	<summary>✅ 展开</summary>

**returns**: `Set<string>`  
获取未知的转换类型标记。

```js
// getUnknownFlags
var flags = Parser.parse("-{{{{a}}}|}-").querySelector("converter-flags");
assert.deepStrictEqual(flags.getUnknownFlags(), new Set(["{{{a}}}"]));
```

</details>

## getVariantFlags

<details>
	<summary>✅ 展开</summary>

**returns**: `Set<string>`  
获取指定语言变体的转换标记。

```js
// getVariantFlags
var flags = Parser.parse("-{zh-cn|}-").querySelector("converter-flags");
assert.deepStrictEqual(flags.getVariantFlags(), new Set(["zh-cn"]));
```

</details>

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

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
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var flags = Parser.parse("-{}-").querySelector("converter-flags");
assert.deepStrictEqual(flags.cloneNode(), flags);
```

</details>

## getAllFlags

<details>
	<summary>展开</summary>

**returns**: `Set<string>`  
获取所有转换类型标记。

```js
// getAllFlags (main)
var flags = Parser.parse("-{A|}-").querySelector("converter-flags");
assert.deepStrictEqual(flags.getAllFlags(), new Set(["A"]));
```

</details>

## getFlagTokens

<details>
	<summary>展开</summary>

**param**: `string` 转换类型标记  
**returns**: [`Token[]`](./Token)  
获取转换类型标记节点。

```js
// getFlagTokens (main)
var flags = Parser.parse("-{A|}-").querySelector("converter-flags");
assert.deepStrictEqual(flags.getFlagTokens("A"), [flags.firstChild]);
```

</details>

## getEffectiveFlags

<details>
	<summary>展开</summary>

**returns**: `Set<string>`  
获取有效的转换类型标记。

```js
// getEffectiveFlags (main)
var flags = Parser.parse("-{}-").querySelector("converter-flags");
assert.deepStrictEqual(flags.getEffectiveFlags(), new Set(["S"]));
```

</details>

## hasFlag

<details>
	<summary>展开</summary>

**param**: `string` 转换类型标记  
**returns**: `boolean`  
是否具有某转换类型标记。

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
	<summary>展开</summary>

**param**: `string` 转换类型标记  
**returns**: `boolean`  
是否具有某有效的转换类型标记。

```js
// hasEffectiveFlag (main)
var flags = Parser.parse("-{}-").querySelector("converter-flags");
assert.ok(flags.hasEffectiveFlag("S"));
```

</details>

## removeFlag

<details>
	<summary>展开</summary>

**param**: `string` 转换类型标记  
移除某转换类型标记。

```js
// removeFlag (main)
var flags = Parser.parse("-{R|}-").querySelector("converter-flags");
flags.removeFlag("R");
assert.equal(flags, "");
```

</details>

## setFlag

<details>
	<summary>展开</summary>

**param**: `string` 转换类型标记  
添加转换类型标记。

```js
// setFlag (main)
var flags = Parser.parse("-{}-").querySelector("converter-flags");
flags.setFlag("R");
assert.equal(flags, "R");
```

</details>

## toggleFlag

<details>
	<summary>展开</summary>

**param**: `string` 转换类型标记  
开关转换类型标记。

```js
// toggleFlag (main)
var flags = Parser.parse("-{R|}-").querySelector("converter-flags");
flags.toggleFlag("R");
flags.toggleFlag("D");
assert.equal(flags, "D");
```

</details>
