- [简介](#简介)
- [Properties](#properties)
	- [type ✅](#type)
	- [sortkey 🌐](#sortkey)
- [Methods](#methods)
	- [json 🌐](#json)
	- [cloneNode](#clonenode)
	- [setSortkey](#setsortkey)
	- [toHtml](#tohtml)

# Other Languages

- [English](./CategoryToken-%28EN%29)

# 简介

分类。这个类继承了 [LinkBaseToken](./LinkBaseToken) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## type

<details>
	<summary>✅ 展开</summary>

**type**: `'category'`  

```js
// type
var {firstChild} = Parser.parse('[[category:a]]');
assert.strictEqual(firstChild.type, 'category');
```

</details>

## sortkey

<details>
	<summary>🌐 展开</summary>

**type**: `string`  
分类关键字。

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
	<summary>🌐 展开</summary>

以HTML格式输出。

```js
// json
var {lastChild} = Parser.parse(' [[category:a| ]]');
assert.deepStrictEqual(lastChild.json(), {
	range: [1, 17],
	childNodes: [
		{
			range: [3, 13],
			childNodes: [
				{
					range: [3, 13],
					data: 'category:a',
				},
			],
			type: 'link-target',
		},
		{
			range: [14, 15],
			childNodes: [
				{
					range: [14, 15],
					data: ' ',
				},
			],
			type: 'link-text',
		},
	],
	type: 'category',
	name: 'Category:A',
	sortkey: ' ',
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
var {firstChild} = Parser.parse('[[category:a#b|c]]');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setSortkey

<details>
	<summary>展开</summary>

**param**: `string` 排序关键字  
设置排序关键字。[`LinkBaseToken.prototype.setLinkText`](./LinkBaseToken#setlinktext) 方法的别名。

</details>

## toHtml

<details>
	<summary>展开</summary>

*加入的版本：1.10.0*

**returns**: `string`  
转换为 HTML。

```js
// toHtml (main)
var {firstChild} = Parser.parse('[[category:a]]');
assert.strictEqual(firstChild.toHtml(), '');
```

</details>
