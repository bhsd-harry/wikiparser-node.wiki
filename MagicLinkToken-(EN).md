<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [innerText ✅](#innertext)
	- [link ✅](#link)
	- [protocol](#protocol)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [getUrl ✅](#geturl)
	- [cloneNode](#clonenode)
	- [setTarget](#settarget)
	- [isParamValue](#isparamvalue)
	- [escape](#escape)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [简体中文](./MagicLinkToken)

# Introduction

Free external link. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## innerText

<details>
	<summary>✅ Expand</summary>

*version added: 1.10.0*

**type**: `string`  
Link text, read-only.

```js
// innerText
var {firstChild} = Parser.parse("ftp://a");
assert.strictEqual(firstChild.innerText, "ftp://a");
```

</details>

## link

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The external link. Read-only in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.

```js
// link
var {firstChild} = Parser.parse("ftp://a");
assert.strictEqual(firstChild.link, "ftp://a");
```

```js
// link (main)
var {firstChild} = Parser.parse("ftp://a");
firstChild.link = "https://b";
assert.equal(firstChild, "https://b");
```

</details>

## protocol

<details>
	<summary>Expand</summary>

**type**: `string`  
Protocol of the external link.

```js
// protocol (main)
var {firstChild} = Parser.parse("ftp://a");
assert.strictEqual(firstChild.protocol, "ftp://");
firstChild.protocol = "https://";
assert.equal(firstChild, "https://a");
```

</details>

# Methods

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var {firstChild} = Parser.parse("http://a。b");
assert.equal(firstChild, "http://a。b");
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: "unterminated-url",
		severity: "warning",
		message: "full-width punctuation in URL",
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 10,
		endIndex: 10,
		suggestions: [
			{
				desc: "whitespace",
				range: [8, 8],
				text: " ",
			},
			{
				desc: "encode",
				range: [8, 9],
				text: "%E3%80%82",
			},
		],
	},
]);
```

</details>

## getUrl

<details>
	<summary>✅ Expand</summary>

**returns**: `URL`  
Get the URL object.

```js
// getUrl
var {firstChild} = Parser.parse("http://a");
assert.deepStrictEqual(firstChild.getUrl(), new URL("http://a/"));
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {firstChild} = Parser.parse("http://a");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setTarget

<details>
	<summary>Expand</summary>

**param**: `string | URL` URL, contains the protocol  
Set the target of the external link.

```js
// setTarget (main)
var {firstChild} = Parser.parse("http://a");
firstChild.setTarget("https://b");
assert.equal(firstChild, "https://b");
```

</details>

## isParamValue

<details>
	<summary>Expand</summary>

**returns**: `boolean`  
Whether it is a template or magic word parameter.

```js
// isParamValue (main)
var link = Parser.parse("{{a|http://a}}").querySelector("free-ext-link");
assert.equal(link, "http://a");
assert.ok(link.isParamValue());
```

</details>

## escape

<details>
	<summary>Expand</summary>

*version added: 1.1.4*

Escape `=`.

```js
// escape (main)
var {firstChild} = Parser.parse("http://a/b?c=");
assert.equal(firstChild, "http://a/b?c=");
firstChild.escape();
assert.equal(firstChild, "http://a/b?c{{=}}");
```

</details>

## toHtml

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**returns**: `string`  
Convert to HTML.

```js
// toHtml (main)
var {firstChild} = Parser.parse("ftp://a");
assert.strictEqual(
	firstChild.toHtml(),
	'<a rel="nofollow" class="external free" href="ftp://a/">ftp://a</a>',
);
({firstChild} = Parser.parse("ISBN 1-2-3-4-5-6-7-8-9-0"));
assert.strictEqual(
	firstChild.toHtml(),
	`<a href="/wiki/Special%3ABookSources%2F1234567890" class="internal mw-magiclink-isbn">ISBN 1-2-3-4-5-6-7-8-9-0</a>`,
);
({firstChild} = Parser.parse("PMID 1"));
assert.strictEqual(
	firstChild.toHtml(),
	`<a class="external mw-magiclink-pmid" rel="nofollow" href="https://www.ncbi.nlm.nih.gov/pubmed/1?dopt=Abstract">PMID 1</a>`,
);
({firstChild} = Parser.parse("RFC 1"));
assert.strictEqual(
	firstChild.toHtml(),
	`<a class="external mw-magiclink-rfc" rel="nofollow" href="https://datatracker.ietf.org/doc/html/rfc1">RFC 1</a>`,
);
```

</details>
