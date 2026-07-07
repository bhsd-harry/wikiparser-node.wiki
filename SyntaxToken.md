- [简介](#简介)
- [Properties](#properties)
	- [type ✅](#type)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [lint ✅](#lint)

# Other Languages

- [English](./SyntaxToken-%28EN%29)

# 简介

各类特殊语法。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## type

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
节点类型。

```js
// type
var {firstChild: {firstChild}} = Parser.parse("#redirect [[a]]"),
	lastChild;
assert.equal(firstChild, "#redirect ");
assert.strictEqual(firstChild.type, "redirect-syntax");

({firstChild: {firstChild}} = Parser.parse("{{uc:a}}"));
assert.equal(firstChild, "uc");
assert.strictEqual(firstChild.type, "magic-word-name");

({firstChild: {firstChild}} = Parser.parse("{|"));
assert.equal(firstChild, "{|");
assert.strictEqual(firstChild.type, "table-syntax");

({firstChild: {lastChild}} = Parser.parse("==a== "));
assert.equal(lastChild, " ");
assert.strictEqual(lastChild.type, "heading-trail");

({firstChild: {firstChild}} = Parser.parse("<translate nowrap></translate>"));
assert.equal(firstChild, " nowrap");
assert.strictEqual(firstChild.type, "translate-attr");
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
var {firstChild: {firstChild}} = Parser.parse("{|");
assert.equal(firstChild, "{|");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

```js
// lint
var {firstChild: {firstChild}} = Parser.parse("{|\n|}");
assert.equal(firstChild, "{|");
assert.deepStrictEqual(firstChild.lint(), []);
```

</details>
