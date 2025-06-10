- [Introduction](#introduction)
- [Properties](#properties)
	- [sortkey 🌐](#sortkey)
	- [type ✅](#type)
- [Methods](#methods)
	- [json 🌐](#json)
	- [setSortkey](#setsortkey)

# Other Languages

- [简体中文](./CategoryToken)

# Introduction

Category. This class inherits all the properties and methods of the [LinkBaseToken](./LinkBaseToken-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.

# Properties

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
var {firstChild} = Parser.parse('[[category:a]]');
firstChild.sortkey = 'b';
assert.equal(firstChild, '[[category:a|b]]');
firstChild.sortkey = undefined;
assert.equal(firstChild, '[[category:a]]');
```

</details>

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

## setSortkey

<details>
	<summary>Expand</summary>

**param**: `string` sort key  
Set the sort key. Alias of [`LinkBaseToken.prototype.setLinkText`](./LinkBaseToken-%28EN%29#setlinktext).

</details>
