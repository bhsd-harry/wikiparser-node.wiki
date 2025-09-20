- [Introduction](#introduction)
- [Properties](#properties)
	- [Inherited properties from TagToken](#inherited-properties-from-tagtoken)
	- [legacy](#legacy)
	- [name](#name)
	- [type ✅](#type)
- [Methods](#methods)
	- [Inherited methods from TagToken](#inherited-methods-from-tagtoken)
	- [cloneNode](#clonenode)
	- [setName](#setname)

# Other Languages

- [简体中文](./TvarToken)

# Introduction

`<tvar>` tags from [Extension:Translate](https://www.mediawiki.org/wiki/Extension:Translate). This class inherits all the properties and methods of the [TagToken](./TagToken-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## Inherited properties from [TagToken](./TagToken-%28EN%29)

- [closing ✅](./TagToken-%28EN%29#closing)

## legacy

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether the legacy syntax is used.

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
	<summary>Expand</summary>

**type**: `string | undefined`  
The name of the variable.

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
	<summary>✅ Expand</summary>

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

## Inherited methods from [TagToken](./TagToken-%28EN%29)

- [findMatchingTag ✅](./TagToken-%28EN%29#findmatchingtag)
- [getRange](./TagToken-%28EN%29#getrange)
- [json 🌐](./TagToken-%28EN%29#json)
- [print 🌐](./TagToken-%28EN%29#print)

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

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
	<summary>Expand</summary>

Set the name of the variable.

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
