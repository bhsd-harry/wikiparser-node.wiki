<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [type ✅](#type)
- [name](#name)
- [attribute](#attribute)
- [combinator](#combinator)
	- [descendant combinator](#descendant-combinator)
	- [child combinator](#child-combinator)
	- [subsequent-sibling combinator](#subsequent-sibling-combinator)
	- [next-sibling combinator](#next-sibling-combinator)
- [pseudo selector](#pseudo-selector)
	- [:root](#root)
	- [:first-child](#first-child)
	- [:first-of-type](#first-of-type)
	- [:last-child](#last-child)
	- [:last-of-type](#last-of-type)
	- [:only-child](#only-child)
	- [:only-of-type](#only-of-type)
	- [:empty](#empty)
	- [:parent](#parent)
	- [:header](#header)
	- [:hidden](#hidden)
	- [:visible](#visible)
	- [:only-whitespace](#only-whitespace)
	- [:any-link](#any-link)
	- [:local-link](#local-link)
	- [:invalid](#invalid)
	- [:required](#required)
	- [:optional](#optional)
	- [:is](#is)
	- [:not](#not)
	- [:nth-child](#nth-child)
	- [:nth-of-type](#nth-of-type)
	- [:nth-last-child](#nth-last-child)
	- [:nth-last-of-type](#nth-last-of-type)
	- [:contains](#contains)
	- [:has](#has)
	- [:lang](#lang)
- [regex selector](#regex-selector)

</details>

# Other Languages

- [简体中文](./Selector)

# Introduction

The design of [Token](./Token-%28EN%29) selector is inspired by [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors) and [jQuery](https://api.jquery.com/category/selectors/).

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# type

<details>
	<summary>✅ Expand</summary>

Similar to CSS tag name selector.

```js
// type
var root = Parser.parse('[[a]]{{{b}}}');
assert.strictEqual(root.querySelectorAll('link, arg').length, 2);
```

</details>

# name

<details>
	<summary>Expand</summary>

Similar to CSS id selector.

```js
// name (main)
var {firstChild} = Parser.parse('<ref/>');
assert(firstChild.matches('ext#ref'));
```

</details>

# attribute

<details>
	<summary>Expand</summary>

Similar to CSS attribute selector.

```js
// attribute (main)
var {firstChild} = Parser.parse('<p id="ab-c" class="c1 c2" style="top:0"/>');
assert.equal(firstChild, '<p id="ab-c" class="c1 c2" style="top:0"/>');
assert(firstChild.matches('[selfClosing]'));
assert(firstChild.matches('[id^=A i]'));
assert(firstChild.matches('[id$=C i]'));
assert(firstChild.matches('[style*=TOP i]'));
assert(firstChild.matches('[name!=P]'));
assert(firstChild.matches('[name=P i]'));
assert(firstChild.matches('[id|=AB i]'));
assert(firstChild.matches('[class~=C1 i]'));
```

</details>

# combinator

Similar to CSS combinator.

## descendant combinator

<details>
	<summary>Expand</summary>

```js
// descendant combinator (main)
var template = Parser.parse('<poem>[[a]]{{{b}}}{{c}}</poem>')
	.querySelector('template');
assert.equal(template, '{{c}}');
assert(template.matches('root template'));
```

</details>

## child combinator

<details>
	<summary>Expand</summary>

```js
// child combinator (main)
var template = Parser.parse('<poem>[[a]]{{{b}}}{{c}}</poem>')
	.querySelector('template');
assert.equal(template, '{{c}}');
assert(template.matches('root > ext > ext-inner > template'));
```

</details>

## subsequent-sibling combinator

<details>
	<summary>Expand</summary>

```js
// subsequent-sibling combinator (main)
var template = Parser.parse('<poem>[[a]]{{{b}}}{{c}}</poem>')
	.querySelector('template');
assert.equal(template, '{{c}}');
assert(template.matches('link ~ template'));
```

</details>

## next-sibling combinator

<details>
	<summary>Expand</summary>

```js
// next-sibling combinator (main)
var template = Parser.parse('<poem>[[a]]{{{b}}}{{c}}</poem>')
	.querySelector('template');
assert.equal(template, '{{c}}');
assert(template.matches('link + arg + template'));
```

</details>

# pseudo selector

Similar to CSS and jQuery pseudo selector.

## root

<details>
	<summary>Expand</summary>

```js
// root (main)
var root = Parser.parse('');
assert(root.matches(':root'));
```

</details>

## first-child

<details>
	<summary>Expand</summary>

```js
// first-child (main)
var {lastChild} = Parser.parse('a<ref/>');
assert(lastChild.matches(':first-child'));
```

</details>

## first-of-type

<details>
	<summary>Expand</summary>

```js
// first-of-type (main)
var {lastChild} = Parser.parse('[[a]]<ref/>');
assert(lastChild.matches(':first-of-type'));
```

</details>

## last-child

<details>
	<summary>Expand</summary>

```js
// last-child (main)
var {firstChild} = Parser.parse('<ref/>a');
assert(firstChild.matches(':last-child'));
```

</details>

## last-of-type

<details>
	<summary>Expand</summary>

```js
// last-of-type (main)
var {firstChild} = Parser.parse('<ref/>[[a]]');
assert(firstChild.matches(':last-of-type'));
```

</details>

## only-child

<details>
	<summary>Expand</summary>

```js
// only-child (main)
var {firstChild} = Parser.parse('<ref/>a');
assert(firstChild.matches(':only-child'));
```

</details>

## only-of-type

<details>
	<summary>Expand</summary>

```js
// only-of-type (main)
var {firstChild} = Parser.parse('<ref/>[[a]]');
assert(firstChild.matches(':only-of-type'));
```

</details>

## empty

<details>
	<summary>Expand</summary>

```js
// empty (main)
var {firstChild} = Parser.parse('<!---->');
assert(firstChild.matches(':empty'));
```

</details>

## parent

<details>
	<summary>Expand</summary>

```js
// parent (main)
var {firstChild} = Parser.parse('<!-- -->');
assert(firstChild.matches(':parent'));
```

</details>

## header

<details>
	<summary>Expand</summary>

```js
// header (main)
var {firstChild} = Parser.parse('==a==');
assert(firstChild.matches(':header'));
```

</details>

## hidden

<details>
	<summary>Expand</summary>

```js
// hidden (main)
var root = Parser.parse('<!-- -->__nocc__');
assert(root.matches(':hidden'));
```

</details>

## visible

<details>
	<summary>展开</summary>

```js
// visible (main)
var root = Parser.parse(' ');
assert(root.matches(':visible'));
```

</details>

## only-whitespace

<details>
	<summary>Expand</summary>

```js
// only-whitespace (main)
var root = Parser.parse(' ');
assert(root.matches(':only-whitespace'));
```

</details>

## any-link

<details>
	<summary>Expand</summary>

```js
// any-link (main)
var [
	{lastChild: a},
	b,
	c,
	d,
	e,
] = Parser.parse('#redirect [[a]]ftp://b PMID 0[//d][[file:e]]')
	.children;
assert.equal(a, '[[a]]');
assert.equal(b, 'ftp://b');
assert.equal(c, 'PMID 0');
assert.equal(d, '[//d]');
assert.equal(e, '[[file:e]]');
assert(a.matches(':any-link'));
assert(b.matches(':any-link'));
assert(c.matches(':any-link'));
assert(d.matches(':any-link'));
assert(e.matches(':any-link'));
```

</details>

## local-link

<details>
	<summary>Expand</summary>

```js
// local-link (main)
var [a, b] = Parser.parse('[[#a]][[file:b|link=#b]]').childNodes;
assert.equal(a, '[[#a]]');
assert.equal(b, '[[file:b|link=#b]]');
assert(a.matches(':local-link'));
assert(b.matches(':local-link'));
```

</details>

## invalid

<details>
	<summary>Expand</summary>

```js
// invalid (main)
var root = Parser.parse('{|\na\n|}<gallery>b|1px</gallery>'),
	a = root.querySelector('table-inter'),
	b = root.querySelector('image-parameter');
assert.equal(a, '\na');
assert.equal(b, '1px');
assert(a.matches(':invalid'));
assert(b.matches(':invalid'));
```

</details>

## required

<details>
	<summary>Expand</summary>

```js
// required (main)
var a = Parser.parse('{{{a}}}').querySelector('arg-name');
assert.equal(a, 'a');
assert(a.matches(':required'));
```

</details>

## optional

<details>
	<summary>Expand</summary>

```js
// optional (main)
var a = Parser.parse('{{{|a}}}').querySelector('arg-default');
assert.equal(a, 'a');
assert(a.matches(':optional'));
```

</details>

## is

<details>
	<summary>Expand</summary>

```js
// is (main)
var root = Parser.parse('');
assert(root.matches(':is(:root, * + *)'));
```

</details>

## not

<details>
	<summary>Expand</summary>

```js
// not (main)
var root = Parser.parse('');
assert(root.matches(':not(arg, * + *)'));
```

</details>

## nth-child

<details>
	<summary>Expand</summary>

```js
// nth-child (main)
var {lastChild} = Parser.parse('[[a]]<ref/>');
assert(lastChild.matches(':nth-child(2)'));
assert(lastChild.matches(':nth-child(even)'));
assert(lastChild.matches(':nth-child(2n)'));
assert(lastChild.matches(':nth-child(:4:2)'));
```

</details>

## nth-of-type

<details>
	<summary>Expand</summary>

```js
// nth-of-type (main)
var {lastChild} = Parser.parse('[[a]]<ref/>');
assert(lastChild.matches(':nth-of-type(1)'));
assert(lastChild.matches(':nth-of-type(odd)'));
assert(lastChild.matches(':nth-of-type(-2n+3)'));
assert(lastChild.matches(':nth-of-type(1:)'));
```

</details>

## nth-last-child

<details>
	<summary>Expand</summary>

```js
// nth-last-child (main)
var {firstChild} = Parser.parse('<ref/>[[a]]');
assert(firstChild.matches(':nth-last-child(2)'));
assert(firstChild.matches(':nth-last-child(even)'));
assert(firstChild.matches(':nth-last-child(2n-2)'));
assert(firstChild.matches(':nth-last-child(:3)'));
```

</details>

## nth-last-of-type

<details>
	<summary>Expand</summary>

```js
// nth-last-of-type (main)
var {firstChild} = Parser.parse('<ref/>[[a]]');
assert(firstChild.matches(':nth-last-of-type(1)'));
assert(firstChild.matches(':nth-last-of-type(odd)'));
assert(firstChild.matches(':nth-last-of-type(3n+1)'));
assert(firstChild.matches(':nth-last-of-type(:)'));
```

</details>

## contains

<details>
	<summary>Expand</summary>

```js
// contains (main)
var root = Parser.parse('[[a]]');
assert(root.matches(':contains([[)'));
```

</details>

## has

<details>
	<summary>Expand</summary>

```js
// has (main)
var root = Parser.parse('<ref>[[a]]</ref>');
assert(root.matches(':has(#A, #B)'));
```

</details>

## lang

<details>
	<summary>Expand</summary>

```js
// lang (main)
var [p, b] = Parser.parse('<poem lang="en"><p lang="zh-cn"><b></poem>')
	.querySelectorAll('html');
assert.equal(p, '<p lang="zh-cn">');
assert.equal(b, '<b>');
assert(p.matches(':lang(zh)'));
assert(p.matches(':lang(zh-CN)'));
assert(!p.matches(':lang(en)'));
assert(b.matches(':lang(en)'));
```

</details>

# regex selector

<details>
	<summary>Expand</summary>

The format is similar to pseudo selector.

```js
// regex (main)
var {firstChild, lastChild} = Parser.parse('[[aa]]<p id=段落>');
assert.equal(firstChild, '[[aa]]');
assert.equal(lastChild, '<p id=段落>');
assert(firstChild.matches(':regex("name, /^A{2,}$/i")#Aa'));
assert(lastChild.matches(String.raw`:regex("id, /\p{L}/u")`));
```

</details>
