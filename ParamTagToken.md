- [简介](#简介)
- [Properties](#properties)
	- [从 MultiLineToken 继承的属性](#从-multilinetoken-继承的属性)
- [Methods](#methods)
	- [从 MultiLineToken 继承的方法](#从-multilinetoken-继承的方法)
	- [cloneNode](#clonenode)
	- [lint ✅](#lint)

# Other Languages

- [English](./ParamTagToken-%28EN%29)

# 简介

逐行指定参数的扩展标签内容，用于 `<dynamicpagelist>` 标签。这个类继承了 [MultiLineToken](./MultiLineToken) 类的全部属性和方法。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## 从 [MultiLineToken](./MultiLineToken) 继承的属性

- [type ✅](./MultiLineToken#type)

# Methods

## 从 [MultiLineToken](./MultiLineToken) 继承的方法

- [print 🌐](./MultiLineToken#print)

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {
	firstChild: {lastChild},
} = Parser.parse('<dynamicpagelist>category = A</dynamicpagelist>');
assert.equal(lastChild, 'category = A');
assert.deepStrictEqual(lastChild.cloneNode(), lastChild);
```

</details>

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

```js
// lint
var {firstChild: {lastChild}} = Parser.parse(`<dynamicpagelist>
category=<nowiki>a</nowiki>
</dynamicpagelist>`);
assert.equal(lastChild, '\ncategory=<nowiki>a</nowiki>\n');
assert.deepStrictEqual(lastChild.lint(), [
	{
		rule: 'no-ignored',
		severity: 'error',
		message: 'invalid parameter of <dynamicpagelist>',
		startLine: 1,
		startCol: 0,
		startIndex: 18,
		endLine: 1,
		endCol: 27,
		endIndex: 45,
	},
]);

({firstChild: {lastChild}} = Parser.parse(`<inputbox>
[type=create]
# {{template}}
</inputbox>`));
assert.equal(lastChild, '\n[type=create]\n# {{template}}\n');
assert.deepStrictEqual(lastChild.lint(), [
	{
		rule: 'no-ignored',
		severity: 'error',
		message: 'invalid parameter of <inputbox>',
		startLine: 1,
		startCol: 0,
		startIndex: 11,
		endLine: 1,
		endCol: 13,
		endIndex: 24,
		suggestions: [
			{
				desc: 'remove',
				range: [11, 24],
				text: '',
			},
		],
	},
	{
		rule: 'no-ignored',
		severity: 'error',
		message: 'invalid parameter of <inputbox>',
		startLine: 2,
		startCol: 0,
		startIndex: 25,
		endLine: 2,
		endCol: 14,
		endIndex: 39,
		suggestions: [
			{
				desc: 'remove',
				range: [25, 39],
				text: '',
			},
		],
	},
]);
```

</details>
