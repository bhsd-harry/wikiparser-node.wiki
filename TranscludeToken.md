<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [name](#name)
	- [modifier](#modifier)
	- [duplication](#duplication)
- [Methods](#methods)
	- [setModifier](#setmodifier)
	- [isTemplate](#istemplate)
	- [lint](#lint)
	- [getAllArgs](#getallargs)
	- [getAnonArgs](#getanonargs)
	- [getArgs](#getargs)
	- [getDuplicatedArgs](#getduplicatedargs)
	- [getPossibleValues](#getpossiblevalues)
	- [cloneNode](#clonenode)
	- [subst](#subst)
	- [safesubst](#safesubst)
	- [hasArg](#hasarg)
	- [getArg](#getarg)
	- [removeArg](#removearg)
	- [getKeys](#getkeys)
	- [getValues](#getvalues)
	- [getValue](#getvalue)
	- [newAnonArg](#newanonarg)
	- [setValue](#setvalue)
	- [anonToNamed](#anontonamed)
	- [replaceTemplate](#replacetemplate)
	- [replaceModule](#replacemodule)
	- [replaceFunction](#replacefunction)
	- [hasDuplicatedArgs](#hasduplicatedargs)
	- [fixDuplication](#fixduplication)
	- [escapeTables](#escapetables)
</details>

## Other Languages

- [English](./TranscludeToken.en)

# 简介

模板或魔术字。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser) 版本中可用。

# Properties

## name

<details>
    <summary>✅ 展开</summary>
    
**type**: `string`  
模板名（含名字空间）或魔术字，只读。

```js
// name
var {firstChild, lastChild} = Parser.parse('{{a}}{{!}}');
assert.equal(firstChild, '{{a}}');
assert.equal(lastChild, '{{!}}');
assert.strictEqual(firstChild.name, 'Template:A');
assert.strictEqual(lastChild.name, '!');
```
</details>

## modifier

<details>
    <summary>✅ 展开</summary>
    
**type**: `string`  
`subst` 和 `safesubst` 等，包含 `:`，只读。

```js
// modifier
var magicWord = Parser.parse('<includeonly>{{subst:REVISIONUSER}}</includeonly>', true)
    .querySelector('magic-word');
assert.equal(magicWord, '{{subst:REVISIONUSER}}');
assert.strictEqual(magicWord.modifier, 'subst:');
```
</details>

## duplication

<details>
    <summary>展开</summary>
    
**type**: `boolean`  
是否存在重复参数。

```js
// duplication
var {firstChild} = Parser.parse('{{a|b|1=b}}');
assert.equal(firstChild, '{{a|b|1=b}}');
assert(firstChild.duplication);
```
</details>

# Methods

## setModifier

<details>
    <summary>✅ 展开</summary>
    
**param**: `string` 引用修饰符  
设置引用修饰符。

```js
// setModifier
var {firstChild} = Parser.parse('{{a}}');
assert.equal(firstChild, '{{a}}');
firstChild.setModifier('subst:');
assert.equal(firstChild, '{{subst:a}}');
```
</details>

## isTemplate

<details>
    <summary>✅ 展开</summary>
    
**returns**: `boolean`  
是否是模板或模块。

```js
// isTemplate
var {firstChild, lastChild} = Parser.parse('{{a}}{{!}}');
assert.equal(firstChild, '{{a}}');
assert.equal(lastChild, '{{!}}');
assert(firstChild.isTemplate());
assert.strictEqual(lastChild.isTemplate(), false);
```
</details>

## lint

<details>
    <summary>✅ 展开</summary>
    
**returns**: `LintError[]`  
报告潜在语法错误。

```js
// lint
var [a, b, c] = Parser.parse(`{{#invoke}}
{{#invoke:[b]#b}}
{{#invoke:c|c|c=1|c=2}}`)
    .querySelectorAll('magic-word');
assert.equal(a, '{{#invoke}}');
assert.equal(b, '{{#invoke:[b]#b}}');
assert.equal(c, '{{#invoke:c|c|c=1|c=2}}');
assert.deepEqual(a.lint(), [
    {
        severity: 'error',
        message: 'missing module name',
        startLine: 0,
        startCol: 0,
        startIndex: 0,
        endLine: 0,
        endCol: 11,
        endIndex: 11,
        excerpt: '{{#invoke}}',
    },
]);
assert.deepEqual(b.lint(), [
    {
        severity: 'error',
        message: 'useless fragment',
        startLine: 1,
        startCol: 10,
        startIndex: 22,
        endLine: 1,
        endCol: 15,
        endIndex: 27,
        excerpt: '[b]#b',
    },
    {
        severity: 'error',
        message: 'illegal module name',
        startLine: 1,
        startCol: 10,
        startIndex: 22,
        endLine: 1,
        endCol: 15,
        endIndex: 27,
        excerpt: '[b]#b',
    },
    {
        severity: 'error',
        message: 'missing module function',
        startLine: 1,
        startCol: 0,
        startIndex: 12,
        endLine: 1,
        endCol: 17,
        endIndex: 29,
        excerpt: '{{#invoke:[b]#b}}',
    },
]);
assert.deepEqual(c.lint(), [
    {
        severity: 'error',
        message: 'duplicated parameter',
        startLine: 2,
        startCol: 14,
        startIndex: 44,
        endLine: 2,
        endCol: 17,
        endIndex: 47,
        excerpt: 'c=1',
    },
    {
        severity: 'error',
        message: 'duplicated parameter',
        startLine: 2,
        startCol: 18,
        startIndex: 48,
        endLine: 2,
        endCol: 21,
        endIndex: 51,
        excerpt: 'c=2',
    },
]);
```
</details>

## getAllArgs

<details>
    <summary>✅ 展开</summary>
    
**returns**: `ParameterToken[]`  
获取所有参数。

```js
// getAllArgs
var {firstChild} = Parser.parse('{{a|b|c=1}}');
assert.equal(firstChild, '{{a|b|c=1}}');
assert.deepStrictEqual(firstChild.getAllArgs(), firstChild.querySelectorAll('parameter'));
```
</details>

## getAnonArgs

<details>
    <summary>✅ 展开</summary>
    
**returns**: `ParameterToken[]`  
获取所有匿名参数。

```js
// getAnonArgs
var {firstChild} = Parser.parse('{{a|b|c=1}}');
assert.equal(firstChild, '{{a|b|c=1}}');
assert.deepStrictEqual(firstChild.getAnonArgs(), [firstChild.querySelector('parameter')]);
```
</details>

## getArgs

<details>
    <summary>✅ 展开</summary>
    
**param**: `string | number`  
**returns**: `Set<ParameterToken>`  
获取指定参数。

```js
// getArgs
var {firstChild} = Parser.parse('{{a|b|1=c}}');
assert.equal(firstChild, '{{a|b|1=c}}');
assert.deepStrictEqual(
    firstChild.getArgs(1),
    new Set(firstChild.querySelectorAll('parameter')),
);
```
</details>

## getDuplicatedArgs

<details>
    <summary>✅ 展开</summary>
    
**returns**: `[string, ParameterToken[]][]`  
获取重名参数。

```js
// getDuplicatedArgs
var {firstChild} = Parser.parse('{{a|b|1=c}}');
assert.equal(firstChild, '{{a|b|1=c}}');
assert.deepStrictEqual(firstChild.getDuplicatedArgs(), [['1', firstChild.querySelectorAll('parameter')]]);
```
</details>

## getPossibleValues

<details>
    <summary>✅ 展开</summary>
    
**returns**: `Token[]`  
对特定魔术字获取可能的取值。

```js
// getPossibleValues
var {firstChild} = Parser.parse('{{#if:a|b|c}}'),
    {childNodes: [, a, b, c]} = firstChild;
assert.equal(firstChild, '{{#if:a|b|c}}');
assert.equal(a, 'a');
assert.equal(b, 'b');
assert.equal(c, 'c');
assert.deepStrictEqual(firstChild.getPossibleValues(), [b.lastChild, c.lastChild]);
```
</details>

## cloneNode

<details>
    <summary>展开</summary>
    
**returns**: `this`  
深拷贝节点。

```js
// cloneNode
var {firstChild, lastChild} = Parser.parse('{{a}}{{!}}');
assert.equal(firstChild, '{{a}}');
assert.equal(lastChild, '{{!}}');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
assert.deepStrictEqual(lastChild.cloneNode(), lastChild);
```
</details>

## subst

<details>
    <summary>展开</summary>
    
替换引用。

```js
// subst
var {firstChild} = Parser.parse('{{a}}');
assert.equal(firstChild, '{{a}}');
firstChild.subst();
assert.equal(firstChild, '{{subst:a}}');
```
</details>

## safesubst

<details>
    <summary>展开</summary>
    
安全的替换引用。

```js
// safesubst
var {firstChild} = Parser.parse('{{a}}');
assert.equal(firstChild, '{{a}}');
firstChild.safesubst();
assert.equal(firstChild, '{{safesubst:a}}');
```
</details>

## hasArg

<details>
    <summary>展开</summary>
    
**param**: `string | number` 参数名  
**returns**: `boolean`  
是否具有某参数。

```js
// hasArg
var {firstChild} = Parser.parse('{{a|b}}');
assert.equal(firstChild, '{{a|b}}');
assert(firstChild.hasArg(1));
```
</details>

## getArg

<details>
    <summary>展开</summary>
    
**param**: `string | number` 参数名  
**returns**: [`ParameterToken`](./ParameterToken)  
获取生效的指定参数。

```js
// getArg
var {firstChild} = Parser.parse('{{a|b|1=c}}');
assert.equal(firstChild, '{{a|b|1=c}}');
assert.strictEqual(firstChild.getArg(1), firstChild.lastChild);
```
</details>

## removeArg

<details>
    <summary>展开</summary>
    
**param**: `string | number` 参数名  
移除指定参数。

```js
// removeArg
var {firstChild} = Parser.parse('{{a|b}}');
assert.equal(firstChild, '{{a|b}}');
firstChild.removeArg(1);
assert.equal(firstChild, '{{a}}');
```
</details>

## getKeys

<details>
    <summary>展开</summary>
    
**returns**: `string[]`  
获取所有参数名。

```js
// getKeys
var {firstChild} = Parser.parse('{{a|b}}');
assert.equal(firstChild, '{{a|b}}');
assert.deepStrictEqual(firstChild.getKeys(), ['1']);
```
</details>

## getValues

<details>
    <summary>展开</summary>
    
**param**: `string | number` 参数名  
**returns**: `string[]`  
获取参数值。

```js
// getValues
var {firstChild} = Parser.parse('{{a|b|1=c}}');
assert.equal(firstChild, '{{a|b|1=c}}');
assert.deepStrictEqual(firstChild.getValues(1), ['b', 'c']);
```
</details>

## getValue

<details>
    <summary>展开</summary>
    
**param**: `string | number` 参数名  
**returns**: `string`  
获取生效的指定参数值。

```js
// getValue
var {firstChild} = Parser.parse('{{a|b|1=c}}');
assert.equal(firstChild, '{{a|b|1=c}}');
assert.deepStrictEqual(firstChild.getValue(1), 'c');
```
</details>

## newAnonArg

<details>
    <summary>展开</summary>
    
**param**: `string` 参数值  
插入匿名参数。

```js
// newAnonArg
var {firstChild} = Parser.parse('{{a}}');
assert.equal(firstChild, '{{a}}');
firstChild.newAnonArg('b');
assert.equal(firstChild, '{{a|b}}');
```
</details>

## setValue

<details>
    <summary>展开</summary>

**param**: `string` 参数名  
**param**: `string` 参数值  
设置参数值。

```js
// setValue
var {firstChild} = Parser.parse('{{a|b}}');
assert.equal(firstChild, '{{a|b}}');
firstChild.setValue('1', 'c');
firstChild.setValue('2', 'd');
assert.equal(firstChild, '{{a|1=c|2=d}}');
```
</details>

## anonToNamed

<details>
    <summary>展开</summary>
    
将匿名参数改写为命名参数。

```js
// anonToNamed
var {firstChild} = Parser.parse('{{a|b|c}}');
assert.equal(firstChild, '{{a|b|c}}');
firstChild.anonToNamed();
assert.equal(firstChild, '{{a|1=b|2=c}}');
```
</details>

## replaceTemplate

<details>
    <summary>展开</summary>

**param**: `string` 模板名  
替换模板名。

```js
// replaceTemplate
var {firstChild} = Parser.parse('{{a}}');
assert.equal(firstChild, '{{a}}')
firstChild.replaceTemplate('b');
assert.equal(firstChild, '{{b}}');
```
</details>

## replaceModule

<details>
    <summary>展开</summary>

**param**: `string` 模块名  
替换模块名。

```js
// replaceModule
var {firstChild} = Parser.parse('{{#invoke:a|b}}');
assert.equal(firstChild, '{{#invoke:a|b}}');
firstChild.replaceModule('c');
assert.equal(firstChild, '{{#invoke:c|b}}');
```
</details>

## replaceFunction

<details>
    <summary>展开</summary>

**param**: `string` 模块函数名  
替换模块函数。

```js
// replaceFunction
var {firstChild} = Parser.parse('{{#invoke:a|b}}');
assert.equal(firstChild, '{{#invoke:a|b}}');
firstChild.replaceFunction('c');
assert.equal(firstChild, '{{#invoke:a|c}}');
```
</details>

## hasDuplicatedArgs

<details>
    <summary>展开</summary>
    
**returns**: `number`  
重复参数计数。

```js
// hasDuplicatedArgs
var {firstChild} = Parser.parse('{{a|b|1=c}}');
assert.equal(firstChild, '{{a|b|1=c}}');
assert.strictEqual(firstChild.hasDuplicatedArgs(), 1);
```
</details>

## fixDuplication

<details>
    <summary>展开</summary>
    
**returns**: `string[]`  
修复重名参数。

```js
// fixDuplication
var {firstChild} = Parser.parse('{{a|b|1=b|1=}}');
assert.equal(firstChild, '{{a|b|1=b|1=}}');
firstChild.fixDuplication();
assert.equal(firstChild, '{{a|b}}');
```
</details>

## escapeTables

<details>
    <summary>展开</summary>
    
**returns**: `this`  
转义模板内的表格。

```js
// escapeTables
var root = Parser.parse('{{a|b=c\n{|\n|-\n|rowspan=2|d\n|}\n}}'),
    {firstChild} = root;
assert.equal(firstChild, '{{a|b=c\n{|\n|-\n|rowspan=2|d\n|}\n}}');
firstChild.escapeTables();
assert.equal(root.toString(), '{{a|b=c\n{{(!}}\n{{!}}-\n{{!}}rowspan=2{{!}}d\n{{!)}}\n}}');
```
</details>
