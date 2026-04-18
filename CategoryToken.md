- [简介](#简介)
- [Properties](#properties)
	- [从 LinkBaseToken 继承的属性](#从-linkbasetoken-继承的属性)
	- [innerText](#innertext)
	- [sortkey 🌐](#sortkey)
	- [type ✅](#type)
- [Methods](#methods)
	- [从 LinkBaseToken 继承的方法](#从-linkbasetoken-继承的方法)
	- [json 🌐](#json)
	- [setSortkey](#setsortkey)

# Other Languages

- [English](./CategoryToken-%28EN%29)

# 简介

分类。这个类继承了 [LinkBaseToken](./LinkBaseToken) 类的全部属性和方法。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## 从 [LinkBaseToken](./LinkBaseToken) 继承的属性

- [fragment 🌐](./LinkBaseToken#fragment)
- [link ✅](./LinkBaseToken#link)
- [name ✅](./LinkBaseToken#name)

## innerText

<details>
	<summary>展开</summary>

*加入的版本：1.32.0*

**type**: `string`  
链接显示文字。

```js
// innerText (main)
var {firstChild} = Parser.parse("[[category:a_b|c]]");
assert.strictEqual(firstChild.innerText, "A b");
```

</details>

## sortkey

<details>
	<summary>🌐 展开</summary>

**type**: `string`  
分类关键字。在 [Browser](./Home#browser-compatible) 版本中为只读属性。

```js
// sortkey (print)
var {
	firstChild,
	lastChild,
} = Parser.parse("[[category:a|&lt;&#124;&#x5d;]][[category:b]]");
assert.strictEqual(firstChild.sortkey, "<|]");
assert.strictEqual(lastChild.sortkey, undefined);
```

```js
// sortkey (main)
var {firstChild} = Parser.parse("[[category:a]]");
firstChild.sortkey = "b";
assert.equal(firstChild, "[[category:a|b]]");
firstChild.sortkey = undefined;
assert.equal(firstChild, "[[category:a]]");
```

</details>

## type

<details>
	<summary>✅ 展开</summary>

**type**: `'category'`  

```js
// type
var {firstChild} = Parser.parse("[[category:a]]");
assert.strictEqual(firstChild.type, "category");
```

</details>

# Methods

## 从 [LinkBaseToken](./LinkBaseToken) 继承的方法

- [cloneNode](./LinkBaseToken#clonenode)
- [lint ✅](./LinkBaseToken#lint)
- [print 🌐](./LinkBaseToken#print)
- [setLinkText](./LinkBaseToken#setlinktext)
- [setTarget](./LinkBaseToken#settarget)
- [toHtml](./LinkBaseToken#tohtml)

## json

<details>
	<summary>🌐 展开</summary>

将语法树保存为 JSON。

```js
// json (print)
var {lastChild} = Parser.parse(" [[category:a| ]]");
assert.deepStrictEqual(lastChild.json(), {
	range: [1, 17],
	type: "category",
	name: "Category:A",
	sortkey: " ",
	childNodes: [
		{
			range: [3, 13],
			type: "link-target",
			childNodes: [
				{
					range: [3, 13],
					data: "category:a",
				},
			],
		},
		{
			range: [14, 15],
			type: "link-text",
			childNodes: [
				{
					range: [14, 15],
					data: " ",
				},
			],
		},
	],
});
```

</details>

## setSortkey

<details>
	<summary>展开</summary>

**param**: `string` 排序关键字  
设置排序关键字。[`LinkBaseToken.prototype.setLinkText`](./LinkBaseToken#setlinktext) 方法的别名。

</details>
