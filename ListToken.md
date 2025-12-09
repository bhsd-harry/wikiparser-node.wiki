<details>
	<summary>目录</summary>

- [简介](#简介)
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

- [English](./ListToken-%28EN%29)

# 简介

位于行首的列表。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## indent

<details>
	<summary>🌐 展开</summary>

*加入的版本：1.16.5*

**type**: `number`  
缩进数。在 [Browser](./Home#browser-compatible) 版本中为只读属性。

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
	<summary>展开</summary>

**type**: `boolean`  
是否包含`:`，只读。

```js
// dd (main)
var {firstChild} = Parser.parse(':');
assert.ok(firstChild.dd);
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
assert.ok(firstChild.dt);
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
assert.ok(firstChild.ul);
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
assert.ok(firstChild.ol);
```

</details>

# Methods

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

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
	<summary>🌐 展开</summary>

将语法树保存为 JSON。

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
