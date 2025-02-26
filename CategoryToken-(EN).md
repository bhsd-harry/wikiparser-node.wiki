- [Introduction](#introduction)
- [Properties](#properties)
	- [type ✅](#type)
	- [sortkey 🌐](#sortkey)
- [Methods](#methods)
	- [json 🌐](#json)
	- [cloneNode](#clonenode)
	- [setSortkey](#setsortkey)
	- [toHtml](#tohtml)

# Other Languages

- [简体中文](./CategoryToken)

# Introduction

Category. This class inherits all the properties and methods of the [LinkBaseToken](./LinkBaseToken-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.

# Properties

## type

<details>
	<summary>✅ Expand</summary>

**type**: `'category'`  

```js
// type
var {firstChild} = Parser.parse('[[category:a]]');
assert.strictEqual(firstChild.type, 'category');
```

</details>

## sortkey

<details>
	<summary>🌐 Expand</summary>

**type**: `string`  
Sort key.

```js
// sortkey (print)
var {firstChild} = Parser.parse('[[category:a|&lt;&#124;&#x5d;]]');
assert.strictEqual(firstChild.sortkey, '<|]');
```

```js
// sortkey (main)
var {firstChild} = Parser.parse('[[category:a|&lt;&#124;&#x5d;]]');
firstChild.sortkey = 'b';
assert.equal(firstChild, '[[category:a|b]]');
```

</details>

# Methods

## json

<details>
	<summary>🌐 Expand</summary>

Save the syntax tree as JSON.

```js
// json
var {lastChild} = Parser.parse(' [[category:a| ]]');
assert.deepStrictEqual(lastChild.json(), {
	range: [1, 17],
	type: 'category',
	name: 'Category:A',
	sortkey: ' ',
	childNodes: [
		{
			range: [3, 13],
			type: 'link-target',
			childNodes: [
				{
					range: [3, 13],
					data: 'category:a',
				},
			],
		},
		{
			range: [14, 15],
			type: 'link-text',
			childNodes: [
				{
					range: [14, 15],
					data: ' ',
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
var {firstChild} = Parser.parse('[[category:a#b|c]]');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setSortkey

<details>
	<summary>Expand</summary>

**param**: `string` sort key  
Set the sort key. Alias of [`LinkBaseToken.prototype.setLinkText`](./LinkBaseToken-%28EN%29#setlinktext).

</details>

## toHtml

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**returns**: `string`  
Convert to HTML.

```js
// toHtml (main)
var {firstChild} = Parser.parse('[[category:a]]');
assert.strictEqual(firstChild.toHtml(), '');
```

</details>
