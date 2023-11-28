- [简介](#简介)
- [Properties](#properties)
	- [default](#default)
	- [name](#name)
- [Methods](#methods)
	- [lint](#lint)
	- [cloneNode](#clonenode)
	- [removeRedundant](#removeredundant)
	- [setName](#setname)
	- [setDefault](#setdefault)

# 简介

被 `{{{}}}` 包裹的模板参数。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser) 版本中可用。

# Properties

## default

<details>
    <summary>✅ 展开</summary>
    
**type**: `string | false`  
预设值。

```js
var arg = Parser.parse('{{{a}}}').firstChild;
assert.equal(arg, '{{{a}}}');
assert.strictEqual(arg.default, false);
arg.default = 'b';
assert.equal(arg, '{{{a|b}}}');
```
</details>

## name

<details>
    <summary>展开</summary>
    
**type**: `string`  
参数名，只读。

```js
var arg = Parser.parse('{{{a}}}').firstChild;
assert.equal(arg, '{{{a}}}');
assert.strictEqual(arg.name, 'a');
```
</details>

# Methods

## lint

<details>
    <summary>✅ 展开</summary>
    
**returns**: `LintError[]`  
报告潜在语法错误。

```js
var noinclude = Parser.parse('{{{a}}}').firstChild;
assert.equal(noinclude, '{{{a}}}');
assert.deepEqual(noinclude.lint(), [
    {
        severity: 'error',
        message: 'unexpected template argument',
        startLine: 0,
        startCol: 0,
        startIndex: 0,
        endLine: 0,
        endCol: 7,
        endIndex: 7,
        excerpt: '{{{a}}}',
    },
]);
var include = Parser.parse('{{{a|b|c}}}', true).firstChild;
assert.equal(include, '{{{a|b|c}}}');
assert.deepEqual(include.lint(), [
    {
        severity: 'error',
        message: 'invisible content inside triple braces',
        startLine: 0,
        startCol: 6,
        startIndex: 6,
        endLine: 0,
        endCol: 8,
        endIndex: 8,
        excerpt: '|c',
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
var arg = Parser.parse('{{{a}}}').firstChild;
assert.equal(arg, '{{{a}}}');
assert.deepStrictEqual(arg.cloneNode(), arg);
```
</details>

## removeRedundant

<details>
    <summary>展开</summary>
    
移除无效部分。

```js
var arg = Parser.parse('{{{a|b|c}}}').firstChild;
assert.equal(arg, '{{{a|b|c}}}');
arg.removeRedundant();
assert.equal(arg, '{{{a|b}}}');
```
</details>

## setName

<details>
    <summary>展开</summary>
    
**param**: `string` 新参数名  
设置参数名。

```js
var arg = Parser.parse('{{{a}}}').firstChild;
assert.equal(arg, '{{{a}}}');
arg.setName('b');
assert.equal(arg, '{{{b}}}');
```
</details>

## setDefault

<details>
    <summary>展开</summary>
    
**param**: `string`  
设置预设值预设值。

```js
var arg = Parser.parse('{{{a}}}').firstChild;
assert.equal(arg, '{{{a}}}');
arg.setDefault('b');
assert.equal(arg, '{{{a|b}}}');
```
</details>
