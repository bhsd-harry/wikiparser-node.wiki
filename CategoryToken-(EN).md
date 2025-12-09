- [Introduction](#introduction)
- [Properties](#properties)
	- [Inherited properties from LinkBaseToken](#inherited-properties-from-linkbasetoken)
	- [innerText](#innertext)
	- [sortkey 🌐](#sortkey)
	- [type ✅](#type)
- [Methods](#methods)
	- [Inherited methods from LinkBaseToken](#inherited-methods-from-linkbasetoken)
	- [json 🌐](#json)
	- [setSortkey](#setsortkey)

# Other Languages

- [简体中文](./CategoryToken)

# Introduction

Category. This class inherits all the properties and methods of the [LinkBaseToken](./LinkBaseToken-%28EN%29) class.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## Inherited properties from [LinkBaseToken](./LinkBaseToken-%28EN%29)

- [fragment 🌐](./LinkBaseToken-%28EN%29#fragment)
- [link ✅](./LinkBaseToken-%28EN%29#link)
- [name ✅](./LinkBaseToken-%28EN%29#name)

## innerText

<details>
	<summary>Expand</summary>

*version added: 1.32.0*

**type**: `string`  
Link text.

```js
// innerText (main)
var {firstChild} = Parser.parse('[[category:a_b|c]]');
assert.strictEqual(firstChild.innerText, 'A b');
```

</details>

## sortkey

<details>
	<summary>🌐 Expand</summary>

**type**: `string`  
Sort key. Read-only in the [Browser](./Home-%28EN%29#browser-compatible) version.

```js
// sortkey (print)
var {
	firstChild,
	lastChild,
} = Parser.parse('[[category:a|&lt;&#124;&#x5d;]][[category:b]]');
assert.strictEqual(firstChild.sortkey, '<|]');
assert.strictEqual(lastChild.sortkey, undefined);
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

## Inherited methods from [LinkBaseToken](./LinkBaseToken-%28EN%29)

- [cloneNode](./LinkBaseToken-%28EN%29#clonenode)
- [lint ✅](./LinkBaseToken-%28EN%29#lint)
- [print 🌐](./LinkBaseToken-%28EN%29#print)
- [setLinkText](./LinkBaseToken-%28EN%29#setlinktext)
- [setTarget](./LinkBaseToken-%28EN%29#settarget)
- [toHtml](./LinkBaseToken-%28EN%29#tohtml)

## json

<details>
	<summary>🌐 Expand</summary>

Save the syntax tree as JSON.

```js
// json (print)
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
