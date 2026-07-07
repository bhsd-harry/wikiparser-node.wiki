- [Introduction](#introduction)
- [Properties](#properties)
	- [closed ✅](#closed)
	- [innerText ✅](#innertext)
	- [name ✅](#name)
	- [selfClosing ✅](#selfclosing)
- [Methods](#methods)
	- [json 🌐](#json)
	- [print 🌐](#print)

# Other Languages

- [简体中文](./TagPairToken)

# Introduction

The parent class of [IncludeToken](./IncludeToken-%28EN%29), [TranslateToken](./TranslateToken-%28EN%29) and [ExtToken](./ExtToken-%28EN%29). This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## closed

<details>
	<summary>✅ Expand</summary>

**type**: `boolean`  
Whether the tag pair is properly closed.

```js
// closed
var {firstChild} = Parser.parse("<includeonly> a");
assert.equal(firstChild, "<includeonly> a");
assert.ok(!firstChild.closed);
firstChild.closed = true;
assert.equal(firstChild, "<includeonly> a</includeonly>");
({firstChild} = Parser.parse("<pre/>"));
assert.equal(firstChild, "<pre/>");
assert.ok(firstChild.closed);
```

</details>

## innerText

<details>
	<summary>✅ Expand</summary>

**type**: `string | undefined`  
If the tag is not self-closing, this property contains the text content inside the tag pair. Read-only.

```js
// innerText
var {firstChild} = Parser.parse("<translate> a </translate>");
assert.equal(firstChild, "<translate> a </translate>");
assert.strictEqual(firstChild.innerText, " a ");
({firstChild} = Parser.parse("<includeonly> b"));
assert.equal(firstChild, "<includeonly> b");
assert.strictEqual(firstChild.innerText, " b");
({firstChild} = Parser.parse("<pre/>"));
assert.equal(firstChild, "<pre/>");
assert.strictEqual(firstChild.innerText, undefined);
```

</details>

## name

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Tag name in lowercase.

```js
// name
var {firstChild} = Parser.parse("<PRE/>");
assert.equal(firstChild, "<PRE/>");
assert.strictEqual(firstChild.name, "pre");
({firstChild} = Parser.parse("<translate></translate>"));
assert.equal(firstChild, "<translate></translate>");
assert.strictEqual(firstChild.name, "translate");
({firstChild} = Parser.parse("<includeonly>"));
assert.equal(firstChild, "<includeonly>");
assert.strictEqual(firstChild.name, "includeonly");
```

</details>

## selfClosing

<details>
	<summary>✅ Expand</summary>

**type**: `boolean`  
Whether the tag is self-closing.

```js
// selfClosing
var {firstChild} = Parser.parse("<translate>a</translate>");
assert.equal(firstChild, "<translate>a</translate>");
assert.ok(!firstChild.selfClosing);
```

```js
// selfClosing (main)
var {firstChild, lastChild} = Parser.parse(`<nowiki>a</nowiki>
<categorytree>b</categorytree>`);
assert.equal(firstChild, "<nowiki>a</nowiki>");
assert.equal(lastChild, "<categorytree>b</categorytree>");
firstChild.selfClosing = true;
assert.equal(firstChild, "<nowiki/>");
lastChild.selfClosing = true;
assert.equal(lastChild, "<categorytree/>");
```

</details>

# Methods

## json

<details>
	<summary>🌐 Expand</summary>

Save the syntax tree as JSON.

```js
// json (print)
var {firstChild} = Parser.parse("<translate>a</translate>");
assert.strictEqual(firstChild.type, "translate");
assert.deepStrictEqual(firstChild.json(), {
	range: [0, 24],
	type: "translate",
	name: "translate",
	selfClosing: false,
	childNodes: [
		{
			range: [10, 10],
			type: "translate-attr",
			childNodes: [],
		},
		{
			range: [11, 12],
			type: "translate-inner",
			childNodes: [
				{
					range: [11, 12],
					data: "a",
				},
			],
		},
	],
});
```

</details>

## print

<details>
	<summary>🌐 Expand</summary>

**returns**: `string`  
Output in HTML format.

```js
// print (print)
var {firstChild} = Parser.parse("<pre/>");
assert.equal(
	firstChild.print(),
	'<span class="wpb-ext">&lt;pre/&gt;</span>',
);
({firstChild} = Parser.parse("<translate>a</translate>"));
assert.equal(
	firstChild.print(),
	`<span class="wpb-ext">&lt;translate&gt;<span class="wpb-ext-inner">a</span>&lt;/translate&gt;</span>`,
);
({firstChild} = Parser.parse("<includeonly>b"));
assert.equal(
	firstChild.print(),
	'<span class="wpb-include">&lt;includeonly&gt;b</span>',
);
```

</details>
