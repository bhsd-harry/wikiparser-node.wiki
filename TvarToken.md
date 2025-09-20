- [简介](#简介)
- [Properties](#properties)
	- [从 TagToken 继承的属性](#从-tagtoken-继承的属性)
	- [legacy](#legacy)
	- [name](#name)
	- [type ✅](#type)
- [Methods](#methods)
	- [从 TagToken 继承的方法](#从-tagtoken-继承的方法)
	- [cloneNode](#clonenode)
	- [setName](#setname)

# Other Languages

- [English](./TvarToken-%28EN%29)

# 简介

[扩展:Translate](https://www.mediawiki.org/wiki/Extension:Translate) 中的 `<tvar>` 标签。这个类继承了 [TagToken](./TagToken) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## 从 [TagToken](./TagToken) 继承的属性

- [closing ✅](./TagToken#closing)

## legacy

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否使用了旧语法。

```js
// legacy (main)
var tvar = Parser.parse('<translate><tvar|1></></translate>')
	.querySelector('tvar');
assert.equal(tvar, '<tvar|1>');
assert.ok(tvar.legacy);
tvar = Parser.parse('<translate><tvar name=2></tvar></translate>')
	.querySelector('tvar');
assert.equal(tvar, '<tvar name=2>');
assert.ok(!tvar.legacy);
```

</details>

## name

<details>
	<summary>展开</summary>

**type**: `string | undefined`  
变量名。

```js
// name (main)
var tvar = Parser.parse('<translate><tvar|1></></translate>')
	.querySelector('tvar');
assert.equal(tvar, '<tvar|1>');
assert.strictEqual(tvar.name, '1');
tvar = Parser.parse('<translate><tvar name="2"></tvar></translate>')
	.querySelector('tvar');
assert.equal(tvar, '<tvar name="2">');
assert.strictEqual(tvar.name, '2');
```

</details>

## type

<details>
	<summary>✅ 展开</summary>

**type**: `'tvar'`  

```js
// type
var tvar = Parser.parse('<translate><tvar|1></></translate>')
	.querySelector('tvar');
assert.equal(tvar, '<tvar|1>');
assert.strictEqual(tvar.type, 'tvar');
```

</details>

# Methods

## 从 [TagToken](./TagToken) 继承的方法

- [findMatchingTag ✅](./TagToken#findmatchingtag)
- [getRange](./TagToken#getrange)
- [json 🌐](./TagToken#json)
- [print 🌐](./TagToken#print)

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var [
	opening,
	closing,
	legacyOpening,
	legacyClosing,
] = Parser.parse('<translate><tvar name=a></tvar><tvar|b></></translate>')
	.querySelectorAll('tvar');
assert.equal(opening, '<tvar name=a>');
assert.equal(closing, '</tvar>');
assert.equal(legacyOpening, '<tvar|b>');
assert.equal(legacyClosing, '</>');
assert.deepStrictEqual(opening.cloneNode(), opening);
assert.deepStrictEqual(closing.cloneNode(), closing);
assert.deepStrictEqual(legacyOpening.cloneNode(), legacyOpening);
assert.deepStrictEqual(legacyClosing.cloneNode(), legacyClosing);
```

</details>

## setName

<details>
	<summary>展开</summary>

设置变量名。

```js
// setName (main)
var tvar = Parser.parse('<translate><tvar|1></></translate>')
	.querySelector('tvar');
assert.equal(tvar, '<tvar|1>');
tvar.setName('a');
assert.equal(tvar, '<tvar|a>');
tvar = Parser.parse(`<translate><tvar name="'"></tvar></translate>`)
	.querySelector('tvar');
assert.equal(tvar, `<tvar name="'">`);
tvar.setName('"');
assert.equal(tvar, `<tvar name='"'>`);
```

</details>
