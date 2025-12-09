<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [indent 🌐](#indent)
	- [dd](#dd)
	- [dt](#dt)
	- [ul](#ul)
	- [ol](#ol)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [json 🌐](#json)
	- [cloneNode](#clonenode)
	- [getRange](#getrange)

</details>

# Other Languages

- [简体中文](./ListToken)

# Introduction

List at the start of the line. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## indent

<details>
	<summary>🌐 Expand</summary>

*version added: 1.16.5*

**type**: `number`  
Indentation. Read-only in the [Browser](./Home-%28EN%29#browser-compatible) version.

```js
// indent (print)
var {firstChild} = Parser.parse('::a');
assert.equal(firstChild, '::');
assert.strictEqual(firstChild.indent, 2);
```

```js
// indent (main)
var {firstChild} = Parser.parse('::a');
firstChild.indent = 1;
assert.equal(firstChild, ':');
```

</details>

## dd

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether it contains `:`, read-only.

```js
// dd (main)
var {firstChild} = Parser.parse(':');
assert.ok(firstChild.dd);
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
assert.ok(firstChild.dt);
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
assert.ok(firstChild.ul);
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
assert.ok(firstChild.ol);
```

</details>

# Methods

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var list = Parser.parse(`Foo
#redirect [[Bar]]`).querySelector('list');
assert.equal(list, '#');
assert.deepStrictEqual(
	list.lint(),
	[
		{
			rule: 'syntax-like',
			severity: 'error',
			message: 'redirect-like syntax in a list item',
			startLine: 1,
			startCol: 0,
			startIndex: 4,
			endLine: 1,
			endCol: 12,
			endIndex: 16,
		},
	],
);
```

</details>

## json

<details>
	<summary>🌐 Expand</summary>

Save the syntax tree as JSON.

```js
// json (print)
var {lastChild} = Parser.parse('\n:');
assert.deepStrictEqual(lastChild.json(), {
	range: [1, 2],
	type: 'list',
	indent: 1,
	childNodes: [
		{
			range: [1, 2],
			data: ':',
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
