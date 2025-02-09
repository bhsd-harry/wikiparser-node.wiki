- [Introduction](#introduction)
- [Properties](#properties)
	- [dd](#dd)
	- [dt](#dt)
	- [ul](#ul)
	- [ol](#ol)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [getRange](#getrange)

# Other Languages

- [简体中文](./ListToken)

# Introduction

List at the start of the line. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

All of the following properties and methods are not available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## dd

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether it contains `:`, read-only.

```js
// dd (main)
var {firstChild} = Parser.parse(':');
assert(firstChild.dd);
```

</details>

## dt

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether it contains `;`, read-only.

```js
// dt (main)
var {firstChild} = Parser.parse(';');
assert(firstChild.dt);
```

</details>

## ul

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether it contains `*`, read-only.

```js
// ul (main)
var {firstChild} = Parser.parse('*');
assert(firstChild.ul);
```

</details>

## ol

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether it contains `#`, read-only.

```js
// ol (main)
var {firstChild} = Parser.parse('#');
assert(firstChild.ol);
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
var {firstChild} = Parser.parse(';');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## getRange

<details>
	<summary>Expand</summary>

**returns**: [`Token`](./Token-%28EN%29)  
Get the range of the list.

```js
// getRange (main)
var {firstChild} = Parser.parse(';a');
assert.equal(firstChild.getRange(), 'a');
({firstChild} = Parser.parse(';a:b'));
assert.equal(firstChild.getRange(), 'a');
```

</details>
