- [简介](#简介)
- [Properties](#properties)
	- [name](#name)
	- [selfClosing](#selfclosing)
	- [innerText](#innertext)
- [Methods](#methods)
	- [lint](#lint)
	- [cloneNode](#clonenode)

# Other Languages

- [English](./ExtToken-%28EN%29)

# 简介

扩展标签。这个类同时混合了 [AttributesToken](./AttributesToken) 类的属性和方法。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
标签名，只读。

```js
// name
var {firstChild} = Parser.parse('<pre>a</pre>');
assert.equal(firstChild, '<pre>a</pre>');
assert.strictEqual(firstChild.name, 'pre');
```

</details>

## selfClosing

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否自封闭。

```js
// selfClosing
var {firstChild} = Parser.parse('<ref/>');
assert.equal(firstChild, '<ref/>');
assert(firstChild.selfClosing);
firstChild.selfClosing = false;
assert.equal(firstChild, '<ref></ref>');
```

</details>

## innerText

<details>
	<summary>展开</summary>

**type**: `string`  
内部 wikitext，只读。

```js
// innerText
var {firstChild} = Parser.parse('<pre>a</pre>');
assert.equal(firstChild, '<pre>a</pre>');
assert.strictEqual(firstChild.innerText, 'a');
```

</details>

# Methods

## lint

<details>
	<summary>✅ 展开</summary>

**returns** `LintError[]`  
报告潜在语法错误。

```js
// lint
var root = Parser.parse('<b title="a<ref>aa</ref>">aaa</b>'),
    ref = root.querySelector('ext#ref');
assert.equal(ref, '<ref>aa</ref>');
assert.deepStrictEqual(ref.lint(), [
    {
        severity: 'error',
        message: 'extension tag in HTML tag attributes',
        startLine: 0,
        startCol: 11,
        startIndex: 11,
        endLine: 0,
        endCol: 24,
        endIndex: 24,
        excerpt: '<b title="a<ref>aa</ref>">aaa</b>',
    },
]);
```

</details>

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode
var {firstChild, lastChild} = Parser.parse('<ref name="a">a</ref><ref name="a"/>'),
    closed = firstChild.cloneNode(),
    selfClosing = lastChild.cloneNode();
assert.equal(firstChild, '<ref name="a">a</ref>');
assert.equal(closed, '<ref name="a">a</ref>');
assert.equal(lastChild, '<ref name="a"/>');
assert.equal(selfClosing, '<ref name="a"/>');
assert.deepStrictEqual(closed, firstChild);
assert.deepStrictEqual(selfClosing, lastChild);
```

</details>
