<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [valid ✅](#valid)
	- [ns ✅](#ns)
	- [fragment ✅](#fragment)
	- [main ✅](#main)
	- [prefix ✅](#prefix)
	- [title ✅](#title)
	- [extension ✅](#extension)
	- [interwiki](#interwiki)
- [Methods](#methods)
	- [getUrl ✅](#geturl)
	- [getRedirection](#getredirection)
	- [autoConvert](#autoconvert)
	- [toSubjectPage](#tosubjectpage)
	- [toTalkPage](#totalkpage)
	- [isTalkPage](#istalkpage)
	- [toBasePage](#tobasepage)
	- [toRootPage](#torootpage)

</details>

# Other Languages

- [English](./Title-%28EN%29)

# 简介

Title 对象由 [Parser.normalizeTitle](./Parser#normalizetitle) 方法生成，代表一个页面的标题。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## valid

<details>
	<summary>✅ 展开</summary>

**type**: `boolean`  
标题是否符合 [MediaWiki 规则](https://www.mediawiki.org/wiki/Manual:PAGENAMEE_encoding)。

```js
// valid
assert.ok(!Parser.normalizeTitle('').valid);
assert.ok(!Parser.normalizeTitle('<').valid);
assert.ok(!Parser.normalizeTitle('&#60;').valid);
assert.ok(
	!Parser.normalizeTitle('%3C', 0, false, undefined, false, true).valid,
);
assert.ok(!Parser.normalizeTitle('#a').valid);
assert.ok(Parser.normalizeTitle('a#a<').valid);
assert.ok(!Parser.normalizeTitle('&amp;nbsp;').valid);
assert.ok(
	!Parser.normalizeTitle('&#x25;25', 0, false, undefined, false, true).valid,
);
```

</details>

## ns

<details>
	<summary>✅ 展开</summary>

**type**: `number`  
[命名空间](https://www.mediawiki.org/wiki/Help:Namespaces)编号。

```js
// ns
var title;
assert.strictEqual(Parser.normalizeTitle(':File:a').ns, 6);
assert.strictEqual(Parser.normalizeTitle('File:a', 10).ns, 6);
title = Parser.normalizeTitle('A', 10);
assert.strictEqual(title.ns, 10);
```

```js
// ns (main)
var title;
Parser.config = 'zhwiki';
Parser.getConfig();
Parser.config.interwiki.push('mw');
title = Parser.normalizeTitle('mw:File:a');
assert.strictEqual(title.ns, 6);
title.ns = 0;
assert.equal(title, 'mw:A');
```

</details>

## fragment

<details>
	<summary>✅ 展开</summary>

**type**: `string | undefined`  
[URI 片段](https://en.wikipedia.org/wiki/URI_fragment)。

```js
// fragment
var title;
assert.strictEqual(Parser.normalizeTitle('Wikitext').fragment, undefined);
title = Parser.normalizeTitle('#%3C');
assert.strictEqual(title.fragment, '<');
```

```js
// fragment (main)
var title;
title = Parser.normalizeTitle('a#%3C');
title.fragment = 'a%20 b&nbsp;';
assert.equal(title, 'A#a_b');
title.fragment = undefined;
assert.equal(title, 'A');
```

</details>

## main

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
不含命名空间的标题主体部分。注意首字母将大写且下划线被替换为空格。

```js
// main
var title = Parser.normalizeTitle('template:birth_ date');
assert.strictEqual(title.main, 'Birth date');
title.main = 'birth_month';
assert.strictEqual(title.main, 'Birth month');
```

</details>

## prefix

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
命名空间标准前缀，只读。

```js
// prefix
assert.strictEqual(Parser.normalizeTitle('Wikipedia:A').prefix, 'Project:');
```

</details>

## title

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
规范的完整标题，只读。注意首字母将大写且空格被替换为下划线。

```js
// title
assert.strictEqual(
	Parser.normalizeTitle(
		'file:a _%26#x25;',
		0,
		false,
		undefined,
		false,
		false,
		true,
	).title,
	'File:A_%',
);
```

</details>

## extension

<details>
	<summary>✅ 展开</summary>

*加入的版本：1.1.0*

**type**: `string | undefined`  
小写的扩展名。

```js
// extension
var title = Parser.normalizeTitle('A.CSS');
assert.strictEqual(title.extension, 'css');
```

```js
// extension (main)
var title = Parser.normalizeTitle('A.CSS');
title.extension = 'js';
assert.equal(title, 'A.js');
title.extension = undefined;
assert.equal(title, 'A');
title.extension = 'json';
assert.equal(title, 'A.json');
```

</details>

## interwiki

<details>
	<summary>展开</summary>

**type**: `string`  
跨维基前缀。注意不含`:`，且使用默认的解析设置时不会包含任何跨维基的信息。

```js
// interwiki (main)
var title;
assert.strictEqual(Parser.normalizeTitle('mw:Main Page', 0).interwiki, '');
Parser.config = 'zhwiki';
Parser.getConfig();
Parser.config.interwiki.push('mw', 'metawiki');
title = Parser.normalizeTitle('mw:Main Page');
assert.strictEqual(title.interwiki, 'mw');
title.interwiki = 'metawiki';
assert.equal(title, 'metawiki:Main_Page');
```

</details>

# Methods

## getUrl

<details>
	<summary>✅ 展开</summary>

*加入的版本：1.10.0*

**returns**: `string`  
获取标题的 URL。

```js
// getUrl
var title = Parser.normalizeTitle('?/a#b');
assert.strictEqual(title.getUrl(), '/wiki/%3F%2Fa#b');
title = Parser.normalizeTitle('#<');
assert.strictEqual(title.getUrl(), '#%3C');
title = Parser.normalizeTitle('');
assert.strictEqual(title.getUrl(), '');
```

```js
// getUrl (main)
var title;
Parser.redirects.set('C', 'D#C');
title = Parser.normalizeTitle('C');
assert.strictEqual(title.getUrl(), '/wiki/D#C');
```

</details>

## getRedirection

<details>
	<summary>展开</summary>

*加入的版本：1.12.0*

**returns**: `[boolean, string]`  
检测标题是否是一个重定向，并获取目标标题。

```js
// getRedirection (main)
var title;
Parser.redirects.set('File:A', 'File:B');
title = Parser.normalizeTitle('media:a');
assert.deepStrictEqual(title.getRedirection(), [true, 'Media:B']);
Parser.conversionTable.set('漢', '汉');
Parser.redirects.set('汉', 'Chinese');
title = Parser.normalizeTitle('漢');
assert.deepStrictEqual(title.getRedirection(), [true, 'Chinese']);
title = Parser.normalizeTitle('c');
assert.deepStrictEqual(title.getRedirection(), [false, 'C']);
```

</details>

## autoConvert

<details>
	<summary>展开</summary>

执行单向转换。这会修改 [`main`](#main) 属性。

```js
// autoConvert (main)
var title;
Parser.conversionTable.set('頁', '页');
Parser.conversionTable.set('首頁', 'Main page');
title = Parser.normalizeTitle('首頁');
title.autoConvert();
assert.strictEqual(title.main, 'Main page');
```

</details>

## toSubjectPage

<details>
	<summary>展开</summary>

*加入的版本：1.1.0*

切换为主页面。

```js
// toSubjectPage (main)
var title = Parser.normalizeTitle('file talk:a.jpg');
title.toSubjectPage();
assert.equal(title, 'File:A.jpg');
```

</details>

## toTalkPage

<details>
	<summary>展开</summary>

*加入的版本：1.1.0*

切换为讨论页面。

```js
// toTalkPage (main)
var title = Parser.normalizeTitle('file:a.jpg');
title.toTalkPage();
assert.equal(title, 'File_talk:A.jpg');
```

</details>

## isTalkPage

<details>
	<summary>展开</summary>

*加入的版本：1.1.0*

是否是讨论页面。

```js
// isTalkPage (main)
var title = Parser.normalizeTitle('file talk:a.jpg');
assert.ok(title.isTalkPage());
```

</details>

## toBasePage

<details>
	<summary>展开</summary>

*加入的版本：1.1.0*

切换为上一级页面。

```js
// toBasePage (main)
var title = Parser.normalizeTitle('A/AA/AAA');
title.toBasePage();
assert.equal(title, 'A/AA');
title.toBasePage();
assert.equal(title, 'A');
```

</details>

## toRootPage

<details>
	<summary>展开</summary>

*加入的版本：1.1.0*

切换为根页面。

```js
// toRootPage (main)
var title = Parser.normalizeTitle('A/AA/AAA');
title.toRootPage();
assert.equal(title, 'A');
```

</details>
