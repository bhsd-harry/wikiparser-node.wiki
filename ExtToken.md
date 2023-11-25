<details>
	<summary>目录</summary>

- [ExtToken](#exttoken)
- [Properties](#properties)
	- [name](#name)
	- [fixed](#fixed)
	- [selfClosing](#selfclosing)
	- [innerText](#innertext)
- [Methods](#methods)
	- [lint](#lint)
	- [cloneNode](#clonenode)
</details>

# ExtToken
扩展标签。这个类同时混合了 [AttributesToken](./AttributesToken) 类的属性和方法。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser) 版本中可用。

# Properties

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
标签名。

```js
var {firstChild} = Parser.parse('<pre>a</pre>');
assert.equal(firstChild, '<pre>a</pre>');
assert.strictEqual(firstChild.name, 'pre');
```
</details>

## fixed

<details>
	<summary>展开</summary>

**type**: `true`  
不可增删子节点。

```js
var {firstChild} = Parser.parse('<pre>a</pre>');
assert.equal(firstChild, '<pre>a</pre>');
assert(firstChild.fixed);
```
</details>

## selfClosing

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否自封闭。

```js
var {firstChild} = Parser.parse('<ref/>');
assert.equal(firstChild, '<ref/>');
assert(firstChild.selfClosing);
```
</details>

## innerText

<details>
	<summary>展开</summary>

**type**: `string`  
内部 wikitext。

```js
var {firstChild} = Parser.parse('<pre>a</pre>');
assert.equal(firstChild, '<pre>a</pre>');
assert.strictEqual(firstChild.innerText, 'a');
```
</details>

# Methods

## lint

<details>
	<summary>✅ 展开</summary>

报告潜在语法错误。

```js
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
    }
]);
```
</details>

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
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
