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

位于行首的列表。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

以下所有属性和方法在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中均不可用。

# Properties

## dd

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否包含`:`，只读。

```js
// dd (main)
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
// dt (main)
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
// ul (main)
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
// ol (main)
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
// cloneNode (main)
var {firstChild} = Parser.parse(';');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## getRange

<details>
	<summary>展开</summary>

**returns**: [`Token`](./Token)  
获取列表行的范围。

```js
// getRange (main)
var {firstChild} = Parser.parse(';a');
assert.equal(firstChild.getRange(), 'a');
({firstChild} = Parser.parse(';a:b'));
assert.equal(firstChild.getRange(), 'a');
```

</details>
