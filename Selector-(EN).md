<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [type ✅](#type)
- [name ✅](#name)
- [attribute](#attribute)
- [combinator](#combinator)
	- [descendant combinator](#descendant-combinator)
	- [child combinator](#child-combinator)
	- [subsequent-sibling combinator](#subsequent-sibling-combinator)
	- [next-sibling combinator](#next-sibling-combinator)
- [pseudo selector](#pseudo-selector)
	- [:any-link](#any-link)
	- [:contains](#contains)
	- [:empty](#empty)
	- [:first-child](#first-child)
	- [:first-of-type](#first-of-type)
	- [:has](#has)
	- [:header](#header)
	- [:hidden](#hidden)
	- [:invalid](#invalid)
	- [:is](#is)
	- [:lang](#lang)
	- [:last-child](#last-child)
	- [:last-of-type](#last-of-type)
	- [:local-link](#local-link)
	- [:not](#not)
	- [:nth-child](#nth-child)
	- [:nth-last-child](#nth-last-child)
	- [:nth-last-of-type](#nth-last-of-type)
	- [:nth-of-type](#nth-of-type)
	- [:only-child](#only-child)
	- [:only-of-type](#only-of-type)
	- [:only-whitespace](#only-whitespace)
	- [:optional](#optional)
	- [:parent](#parent)
	- [:required](#required)
	- [:root](#root)
	- [:scope](#scope)
	- [:valid](#valid)
	- [:visible](#visible)
- [regex selector](#regex-selector)

</details>

# Other Languages

- [简体中文](./Selector)

# Introduction

The design of [Token](./Tokens-%28EN%29) selector is inspired by [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors) and [jQuery](https://api.jquery.com/category/selectors/).

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# type

<details>
	<summary>✅ Expand</summary>

Similar to CSS tag name selector.

```js
// type
var root = Parser.parse("[[a]]{{{b}}}"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "[[a]]");
assert.equal(lastChild, "{{{b}}}");
assert.deepStrictEqual(
	root.querySelectorAll("link, arg"),
	[firstChild, lastChild],
);
```

</details>

# name

<details>
	<summary>✅ Expand</summary>

Similar to CSS id selector.

```js
// name
var root = Parser.parse("<ref/><poem/>"),
	{firstChild} = root;
assert.equal(firstChild, "<ref/>");
assert.deepStrictEqual(root.querySelectorAll("ext#ref"), [firstChild]);
```

```js
// name (main)
var {firstChild} = Parser.parse("[[()]]");
assert.equal(firstChild, "[[()]]");
// Escape special characters
assert.ok(firstChild.matches(String.raw`#\(\)`));
```

</details>

# attribute

<details>
	<summary>Expand</summary>

Similar to CSS attribute selector.

```js
// attribute (main)
var root = Parser.parse('<p id="ab-c" class="c1 c2" style="top:0"/>'),
	{firstChild} = root,
	attrs = firstChild.firstChild;
assert.equal(firstChild, '<p id="ab-c" class="c1 c2" style="top:0"/>');
assert.equal(attrs, ' id="ab-c" class="c1 c2" style="top:0"');
assert.deepStrictEqual(root.querySelectorAll("[selfClosing]"), [firstChild]);
assert.deepStrictEqual(root.querySelectorAll("[id^=A i]"), [firstChild, attrs]);
assert.deepStrictEqual(root.querySelectorAll("[id$=C i]"), [firstChild, attrs]);
assert.deepStrictEqual(
	root.querySelectorAll("html[style*=TOP i]"),
	[firstChild],
);
assert.ok(firstChild.matches("[name!=P]"));
assert.deepStrictEqual(
	root.querySelectorAll("[name=P i]"),
	[firstChild, attrs],
);
assert.deepStrictEqual(
	root.querySelectorAll("[id|=AB i]"),
	[firstChild, attrs],
);
assert.deepStrictEqual(
	root.querySelectorAll("[class~=C1 i]"),
	[firstChild, attrs],
);
assert.deepStrictEqual(
	root.querySelectorAll("[classList~=C1 i]"),
	[firstChild, attrs],
);
({firstChild} = Parser.parse("__INDEX__"));
assert.equal(firstChild, "__INDEX__");
assert.ok(firstChild.matches('[pattern="^INDEX$"]'));
```

</details>

# combinator

Similar to CSS combinator.

## descendant combinator

<details>
	<summary>Expand</summary>

```js
// descendant combinator (main)
var root = Parser.parse("<poem>{{a}}</poem>{{b}}"),
	template = root.querySelector("template");
assert.equal(template, "{{a}}");
assert.deepStrictEqual(
	root.querySelectorAll("ext template#Template:A"),
	[template],
);
```

</details>

## child combinator

<details>
	<summary>Expand</summary>

```js
// child combinator (main)
var root = Parser.parse("<poem>{{a}}</poem>{{b}}"),
	template = root.querySelector("template");
assert.equal(template, "{{a}}");
assert.deepStrictEqual(
	root.querySelectorAll("root > ext > ext-inner > template"),
	[template],
);
```

</details>

## subsequent-sibling combinator

<details>
	<summary>Expand</summary>

```js
// subsequent-sibling combinator (main)
var root = Parser.parse("<poem>[[a]]{{b}}</poem>{{c}}"),
	template = root.querySelector("template");
assert.equal(template, "{{b}}");
assert.deepStrictEqual(root.querySelectorAll("link ~ template"), [template]);
assert.ok(!root.matches("* ~ root"));
```

</details>

## next-sibling combinator

<details>
	<summary>Expand</summary>

```js
// next-sibling combinator (main)
var root = Parser.parse("<poem>[[a]]{{{b}}}{{c}}</poem>{{d}}"),
	template = root.querySelector("template");
assert.equal(template, "{{c}}");
assert.deepStrictEqual(
	root.querySelectorAll("link + arg + template"),
	[template],
);
```

</details>

# pseudo selector

Similar to CSS and jQuery pseudo selector.

## any-link

<details>
	<summary>Expand</summary>

```js
// any-link (main)
var root = Parser.parse("#redirect [[a]]ftp://b PMID 0[//d][[file:e]]"),
	[{lastChild: a}, b, c, d, e] = root.children;
assert.equal(a, "[[a]]");
assert.equal(b, "ftp://b");
assert.equal(c, "PMID 0");
assert.equal(d, "[//d]");
assert.equal(e, "[[file:e]]");
assert.deepStrictEqual(root.querySelectorAll(":any-link"), [a, b, c, d, e]);
```

</details>

## contains

<details>
	<summary>Expand</summary>

```js
// contains (main)
var root = Parser.parse("[[a]]"),
	{firstChild} = root;
assert.deepStrictEqual(root.querySelectorAll(":contains([[)"), [firstChild]);
```

</details>

## empty

<details>
	<summary>Expand</summary>

```js
// empty (main)
var root = Parser.parse("<!---->"),
	{firstChild} = root;
assert.deepStrictEqual(root.querySelectorAll(":empty"), [firstChild]);
```

</details>

## first-child

<details>
	<summary>Expand</summary>

```js
// first-child (main)
var root = Parser.parse("a<ref/>[[b]]"),
	{firstElementChild} = root;
assert.equal(firstElementChild, "<ref/>");
assert.deepStrictEqual(
	root.querySelectorAll("root > :first-child"),
	[firstElementChild],
);
```

</details>

## first-of-type

<details>
	<summary>Expand</summary>

```js
// first-of-type (main)
var root = Parser.parse("a<ref/>[[b]]"),
	{firstElementChild, lastChild} = root;
assert.equal(firstElementChild, "<ref/>");
assert.equal(lastChild, "[[b]]");
assert.deepStrictEqual(
	root.querySelectorAll("root > :first-of-type"),
	[firstElementChild, lastChild],
);
```

</details>

## has

<details>
	<summary>Expand</summary>

```js
// has (main)
var root = Parser.parse("<ref>[[a]]</ref>"),
	attrs = root.querySelector("ext-attrs"),
	inner = attrs.nextSibling;
assert.equal(attrs, "");
assert.equal(inner, "[[a]]");
assert.ok(root.matches(":has(#A, #B)"));
assert.deepStrictEqual(root.querySelectorAll(":has(+ ext-inner)"), [attrs]);
assert.deepStrictEqual(root.querySelectorAll(":has(> link)"), [inner]);
assert.deepStrictEqual(
	root.querySelectorAll(":has(+ ext-inner, > link)"),
	[attrs, inner],
);
```

</details>

## header

<details>
	<summary>Expand</summary>

```js
// header (main)
var root = Parser.parse("==a=="),
	{firstChild} = root;
assert.deepStrictEqual(root.querySelectorAll(":header"), [firstChild]);
```

</details>

## hidden

<details>
	<summary>Expand</summary>

```js
// hidden (main)
var root = Parser.parse("<!-- -->__nocc__"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "<!-- -->");
assert.equal(lastChild, "__nocc__");
assert.ok(root.matches(":hidden"));
assert.deepStrictEqual(
	root.querySelectorAll(":hidden"),
	[firstChild, lastChild],
);
```

</details>

## invalid

<details>
	<summary>Expand</summary>

```js
// invalid (main)
var root = Parser.parse("{|\na\n|}<gallery>b|1px</gallery>"),
	a = root.querySelector("table-inter"),
	b = root.querySelector("image-parameter");
assert.equal(a, "\na");
assert.equal(b, "1px");
assert.deepStrictEqual(root.querySelectorAll(":invalid"), [a, b]);
```

</details>

## is

<details>
	<summary>Expand</summary>

```js
// is (main)
var root = Parser.parse("[[a]]{{b}}"),
	{firstChild, lastChild} = root;
assert.deepStrictEqual(
	root.querySelectorAll(":is(#A, * + *)"),
	[firstChild, lastChild],
);
```

</details>

## lang

<details>
	<summary>Expand</summary>

```js
// lang (main)
var root = Parser.parse('<poem lang="en"><p lang="zh-cn"><b></poem>'),
	[p, b] = root.querySelectorAll("html");
assert.equal(p, '<p lang="zh-cn">');
assert.equal(b, "<b>");
assert.ok(p.matches(":lang(zh)"));
assert.ok(p.matches(":lang(zh-CN)"));
assert.ok(!p.matches(":lang(en)"));
assert.ok(b.matches(":lang(en)"));
assert.ok(!root.matches(":lang(en)"));
```

</details>

## last-child

<details>
	<summary>Expand</summary>

```js
// last-child (main)
var root = Parser.parse("<ref/>a"),
	{firstChild} = root;
assert.equal(firstChild, "<ref/>");
assert.deepStrictEqual(
	root.querySelectorAll("root > :last-child"),
	[firstChild],
);
```

</details>

## last-of-type

<details>
	<summary>Expand</summary>

```js
// last-of-type (main)
var root = Parser.parse("<ref/>[[a]]"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "<ref/>");
assert.equal(lastChild, "[[a]]");
assert.deepStrictEqual(
	root.querySelectorAll("root > :last-of-type"),
	[firstChild, lastChild],
);
```

</details>

## local-link

<details>
	<summary>Expand</summary>

```js
// local-link (main)
var root = Parser.parse("[[#a]][[file:b|link=#b]]"),
	[a, b] = root.childNodes;
assert.equal(a, "[[#a]]");
assert.equal(b, "[[file:b|link=#b]]");
assert.deepStrictEqual(root.querySelectorAll(":local-link"), [a, b]);
```

</details>

## not

<details>
	<summary>Expand</summary>

```js
// not (main)
var root = Parser.parse("");
assert.ok(root.matches(":not(arg, * + *)"));
```

</details>

## nth-child

<details>
	<summary>Expand</summary>

```js
// nth-child (main)
var {lastChild} = Parser.parse("[[a]]<ref/>");
assert.ok(lastChild.matches(":nth-child(2)"));
assert.ok(lastChild.matches(":nth-child(even)"));
assert.ok(lastChild.matches(":nth-child(2n)"));
assert.ok(lastChild.matches(":nth-child(:4:2)"));
```

</details>

## nth-last-child

<details>
	<summary>Expand</summary>

```js
// nth-last-child (main)
var {firstChild} = Parser.parse("<ref/>[[a]]");
assert.ok(firstChild.matches(":nth-last-child(2)"));
assert.ok(firstChild.matches(":nth-last-child(even)"));
assert.ok(firstChild.matches(":nth-last-child(2n-2)"));
assert.ok(firstChild.matches(":nth-last-child(:3)"));
```

</details>

## nth-last-of-type

<details>
	<summary>Expand</summary>

```js
// nth-last-of-type (main)
var {firstChild} = Parser.parse("<ref/>[[a]]");
assert.ok(firstChild.matches(":nth-last-of-type(1)"));
assert.ok(firstChild.matches(":nth-last-of-type(odd)"));
assert.ok(firstChild.matches(":nth-last-of-type(3n+1)"));
assert.ok(firstChild.matches(":nth-last-of-type(:)"));
```

</details>

## nth-of-type

<details>
	<summary>Expand</summary>

```js
// nth-of-type (main)
var {lastChild} = Parser.parse("[[a]]<ref/>");
assert.ok(lastChild.matches(":nth-of-type(1)"));
assert.ok(lastChild.matches(":nth-of-type(odd)"));
assert.ok(lastChild.matches(":nth-of-type(-2n+3)"));
assert.ok(lastChild.matches(":nth-of-type(1:)"));
```

</details>

## only-child

<details>
	<summary>Expand</summary>

```js
// only-child (main)
var root = Parser.parse("<ref/>a"),
	{firstChild} = root;
assert.equal(firstChild, "<ref/>");
assert.deepStrictEqual(
	root.querySelectorAll("root > :only-child"),
	[firstChild],
);
```

</details>

## only-of-type

<details>
	<summary>Expand</summary>

```js
// only-of-type (main)
var root = Parser.parse("<ref/>[[a]]"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "<ref/>");
assert.equal(lastChild, "[[a]]");
assert.deepStrictEqual(
	root.querySelectorAll("root > :only-of-type"),
	[firstChild, lastChild],
);
```

</details>

## only-whitespace

<details>
	<summary>Expand</summary>

```js
// only-whitespace (main)
var root = Parser.parse(" ");
assert.ok(root.matches(":only-whitespace"));
```

</details>

## optional

<details>
	<summary>Expand</summary>

```js
// optional (main)
var root = Parser.parse("{{{|a}}}"),
	{firstChild} = root,
	{lastChild} = firstChild;
assert.equal(lastChild, "a");
// Not applicable to the root
assert.ok(!root.matches(":optional"));
assert.deepStrictEqual(
	root.querySelectorAll(":optional"),
	[firstChild, lastChild],
);
```

</details>

## parent

<details>
	<summary>Expand</summary>

```js
// parent (main)
var root = Parser.parse("<!-- -->"),
	{firstChild} = root;
assert.deepStrictEqual(root.querySelectorAll(":parent"), [firstChild]);
```

</details>

## required

<details>
	<summary>Expand</summary>

```js
// required (main)
var root = Parser.parse("{{{a}}}\n=b="),
	a = root.querySelector("arg-name"),
	b = root.querySelector("heading-title");
assert.equal(a, "a");
assert.equal(b, "b");
// Not applicable to the root
assert.ok(!root.matches(":required"));
assert.ok(a.matches(":required"));
assert.ok(b.matches(":required"));
```

</details>

## root

<details>
	<summary>Expand</summary>

```js
// root (main)
var root = Parser.parse("");
assert.ok(root.matches(":root"));
```

</details>

## scope

<details>
	<summary>Expand</summary>

*version added: 1.13.0*

```js
// scope (main)
var root = Parser.parse("[[a]]"),
	{firstChild} = root;
assert.ok(firstChild.matches(":scope"));
assert.deepStrictEqual(root.querySelectorAll(":is(:scope > *)"), [firstChild]);
```

</details>

## valid

<details>
	<summary>Expand</summary>

*version added: 1.13.0*

```js
// valid (main)
var root = Parser.parse("{|\na\n|}<gallery>b|1px</gallery>"),
	a = root.querySelector("table-inter"),
	b = root.querySelector("image-parameter");
assert.equal(a, "\na");
assert.equal(b, "1px");
assert.ok(!a.matches(":valid"));
assert.ok(!b.matches(":valid"));
```

</details>

## visible

<details>
	<summary>展开</summary>

```js
// visible (main)
var root = Parser.parse(" ");
assert.ok(root.matches(":visible"));
```

</details>

# regex selector

<details>
	<summary>Expand</summary>

The format is similar to pseudo selector.

```js
// regex (main)
var root = Parser.parse("[[aa]]<p id=段落>"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "[[aa]]");
assert.equal(lastChild, "<p id=段落>");
assert.deepStrictEqual(
	root.querySelectorAll(':regex("name, /^A{2,}$/i")'),
	[firstChild],
);
assert.ok(lastChild.matches(String.raw`:regex("id, /\p{L}/u")`));
```

</details>
