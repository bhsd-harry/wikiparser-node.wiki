<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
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

- [简体中文](./TranscludeToken)

# Introduction

Template or magic word.

✅ Available in the [Mini](./Home.en#mini) and [Browser](./Home.en#browser) versions.

# Properties

## name

<details>
    <summary>✅ Expand</summary>
    
**type**: `string`  
Name of template (with namespace) or magic word, read-only.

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
    <summary>✅ Expand</summary>
    
**type**: `string`  
Modifier of magic word, such as `subst` and `safesubst`, containing `:`, read-only.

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
    <summary>Expand</summary>
    
**type**: `boolean`  
Whether there are duplicate parameters, read-only.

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
    <summary>✅ Expand</summary>
    
**param**: `string` Modifier of transclusion  
Set modifier of transclusion.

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
    <summary>✅ Expand</summary>
    
**returns**: `boolean`  
Whether is template / module or not.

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
    <summary>✅ Expand</summary>
    
**returns**: `LintError[]`  
Report potential grammar errors.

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
    <summary>✅ Expand</summary>
    
**returns**: `ParameterToken[]`  
Get all parameters.

```js
// getAllArgs
var {firstChild} = Parser.parse('{{a|b|c=1}}');
assert.equal(firstChild, '{{a|b|c=1}}');
assert.deepStrictEqual(firstChild.getAllArgs(), firstChild.querySelectorAll('parameter'));
```
</details>

## getAnonArgs

<details>
    <summary>✅ Expand</summary>
    
**returns**: `ParameterToken[]`  
Get all anonymous parameters.

```js
// getAnonArgs
var {firstChild} = Parser.parse('{{a|b|c=1}}');
assert.equal(firstChild, '{{a|b|c=1}}');
assert.deepStrictEqual(firstChild.getAnonArgs(), [firstChild.querySelector('parameter')]);
```
</details>

## getArgs

<details>
    <summary>✅ Expand</summary>
    
**param**: `string | number`  
**returns**: `Set<ParameterToken>`  
Get specified parameters.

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
    <summary>✅ Expand</summary>
    
**returns**: `[string, ParameterToken[]][]`  
Get duplicated parameters.

```js
// getDuplicatedArgs
var {firstChild} = Parser.parse('{{a|b|1=c}}');
assert.equal(firstChild, '{{a|b|1=c}}');
assert.deepStrictEqual(firstChild.getDuplicatedArgs(), [['1', firstChild.querySelectorAll('parameter')]]);
```
</details>

## getPossibleValues

<details>
    <summary>✅ Expand</summary>
    
**returns**: `Token[]`  
Get possible values for specific magic word.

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
    <summary>Expand</summary>
    
**returns**: `this`  
Deep clone of the node.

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
    <summary>Expand</summary>

Substitution.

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
    <summary>Expand</summary>

Safe substitution.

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
    <summary>Expand</summary>
    
**param**: `string | number` Name of parameter  
**returns**: `boolean`  
Whether the node has specified parameter.

```js
// hasArg
var {firstChild} = Parser.parse('{{a|b}}');
assert.equal(firstChild, '{{a|b}}');
assert(firstChild.hasArg(1));
```
</details>

## getArg

<details>
    <summary>Expand</summary>
    
**param**: `string | number` Name of parameter  
**returns**: [`ParameterToken`](./ParameterToken.en)  
Get specified parameter.

```js
// getArg
var {firstChild} = Parser.parse('{{a|b|1=c}}');
assert.equal(firstChild, '{{a|b|1=c}}');
assert.strictEqual(firstChild.getArg(1), firstChild.lastChild);
```
</details>

## removeArg

<details>
    <summary>Expand</summary>
    
**param**: `string | number` Name of parameter  
Remove specified parameter.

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
    <summary>Expand</summary>
    
**returns**: `string[]`  
Get all parameter names.

```js
// getKeys
var {firstChild} = Parser.parse('{{a|b}}');
assert.equal(firstChild, '{{a|b}}');
assert.deepStrictEqual(firstChild.getKeys(), ['1']);
```
</details>

## getValues

<details>
    <summary>Expand</summary>
    
**param**: `string | number` Name of parameter  
**returns**: `string[]`  
Get specified parameter values.

```js
// getValues
var {firstChild} = Parser.parse('{{a|b|1=c}}');
assert.equal(firstChild, '{{a|b|1=c}}');
assert.deepStrictEqual(firstChild.getValues(1), ['b', 'c']);
```
</details>

## getValue

<details>
    <summary>Expand</summary>
    
**param**: `string | number` Name of parameter  
**returns**: `string`  
Get effective value of the specified parameter.

```js
// getValue
var {firstChild} = Parser.parse('{{a|b|1=c}}');
assert.equal(firstChild, '{{a|b|1=c}}');
assert.deepStrictEqual(firstChild.getValue(1), 'c');
```
</details>

## newAnonArg

<details>
    <summary>Expand</summary>
    
**param**: `string` Parameter value  
Insert anonymous parameter.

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
    <summary>Expand</summary>

**param**: `string` Name of parameter  
**param**: `string` Parameter value  
Set specified parameter value.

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
    <summary>Expand</summary>

Convert anonymous parameters to named parameters.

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
    <summary>Expand</summary>

**param**: `string` Template name  
Rename template.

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
    <summary>Expand</summary>

**param**: `string` Module name  
Rename module.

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
    <summary>Expand</summary>

**param**: `string` Function name  
Rename module function.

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
    <summary>Expand</summary>
    
**returns**: `number`  
Get the number of duplicated parameters.

```js
// hasDuplicatedArgs
var {firstChild} = Parser.parse('{{a|b|1=c}}');
assert.equal(firstChild, '{{a|b|1=c}}');
assert.strictEqual(firstChild.hasDuplicatedArgs(), 1);
```
</details>

## fixDuplication

<details>
    <summary>Expand</summary>
    
**returns**: `string[]`  
Fix duplicated parameters.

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
    <summary>Expand</summary>
    
**returns**: `this`  
Escape tables in template.

```js
// escapeTables
var root = Parser.parse('{{a|b=c\n{|\n|-\n|rowspan=2|d\n|}\n}}'),
    {firstChild} = root;
assert.equal(firstChild, '{{a|b=c\n{|\n|-\n|rowspan=2|d\n|}\n}}');
firstChild.escapeTables();
assert.equal(root.toString(), '{{a|b=c\n{{(!}}\n{{!}}-\n{{!}}rowspan=2{{!}}d\n{{!)}}\n}}');
```
</details>
