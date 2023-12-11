- [简介](#简介)
- [Properties](#properties)
	- [dd](#dd)
	- [dt](#dt)
	- [ul](#ul)
	- [ol](#ol)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [getRange](#getrange)

# Other Languages

- [English](./ListToken-%28EN%29)

# 简介

位于行首的列表。

以下所有属性和方法在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中均不可用。

# Properties

## dd

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否包含`:`，只读。

```js
// dd
var {firstChild} = Parser.parse(':');
assert(firstChild.dd);
```

</details>

## dt

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否包含`;`，只读。

```js
// dt
var {firstChild} = Parser.parse(';');
assert(firstChild.dt);
```

</details>

## ul

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否包含`*`，只读。

```js
// ul
var {firstChild} = Parser.parse('*');
assert(firstChild.ul);
```

</details>

## ol

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否包含`#`，只读。

```js
// ol
var {firstChild} = Parser.parse('#');
assert(firstChild.ol);
```

</details>

# Methods

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode
var {firstChild} = Parser.parse(';');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## getRange

<details>
	<summary>展开</summary>

**returns**: [`AstRange`](./AstRange)  
获取列表行的范围。

```js
// getRange
var {firstChild} = Parser.parse(';a'),
	range = firstChild.getRange();
assert.equal(range, ';a');
```

</details>
