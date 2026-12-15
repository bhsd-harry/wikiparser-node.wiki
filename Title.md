<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [extension ✅](#extension)
	- [fragment ✅](#fragment)
	- [interwiki](#interwiki)
	- [main ✅](#main)
	- [ns ✅](#ns)
	- [prefix ✅](#prefix)
	- [valid ✅](#valid)
- [Methods](#methods)
	- [autoConvert](#autoconvert)
	- [getDisplayTitle](#getdisplaytitle)
	- [getFileUrl](#getfileurl)
	- [getRedirection](#getredirection)
	- [getTitle ✅](#gettitle)
	- [getUrl ✅](#geturl)
	- [isRedirect](#isredirect)
	- [isTalkPage](#istalkpage)
	- [toBasePage](#tobasepage)
	- [toRootPage](#torootpage)
	- [toSubjectPage](#tosubjectpage)
	- [toTalkPage](#totalkpage)

</details>

# Other Languages

- [English](./Title-%28EN%29)

# 简介

Title 对象由 [Parser.normalizeTitle](./Parser#normalizetitle) 方法生成，代表一个页面的标题。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#浏览器版本) 版本中可用。  

# Properties

## extension

<details>
	<summary>✅ 展开</summary>

*加入的版本：1.1.0*

**type**: `string | undefined`  
小写的扩展名。在 [Mini](./Home#wikilint) 和 [Browser](./Home#浏览器版本) 版本中为只读属性。

```js
// extension
assert.strictEqual(Parser.normalizeTitle("A.CSS").extension, "css");
assert.strictEqual(Parser.normalizeTitle("A").extension, undefined);
```

```js
// extension (main)
var title = Parser.normalizeTitle("A.CSS");
title.extension = "JS";
assert.equal(title, "A.JS");
title.extension = undefined;
assert.equal(title, "A");
title.extension = "json";
assert.equal(title, "A.json");
```

</details>

## fragment

<details>
	<summary>✅ 展开</summary>

**type**: `string | undefined`  
[URI 片段](https://en.wikipedia.org/wiki/URI_fragment)。在 [Mini](./Home#wikilint) 和 [Browser](./Home#浏览器版本) 版本中为只读属性。

```js
// fragment
assert.strictEqual(Parser.normalizeTitle("Wikitext").fragment, undefined);
assert.strictEqual(Parser.normalizeTitle("#&nbsp;  %3C ").fragment, "_<");
```

```js
// fragment (main)
var title = Parser.normalizeTitle("a#%3C");
title.fragment = "a%20 b&nbsp;";
assert.equal(title, "A#a_b");
title.fragment = undefined;
assert.equal(title, "A");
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
assert.strictEqual(Parser.normalizeTitle("mw:Main Page", 0).interwiki, "");
Parser.getConfig();
Parser.config.interwiki = ["mw", "metawiki"];
title = Parser.normalizeTitle("mw:Main Page");
assert.strictEqual(title.interwiki, "mw");
title.interwiki = "metawiki";
assert.equal(title, "metawiki:Main_Page");
```

</details>

## main

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
不含命名空间的标题主体部分。注意首字母将大写且下划线被替换为空格。

```js
// main
var title = Parser.normalizeTitle("template:birth_ date:mm");
assert.strictEqual(title.main, "Birth date:mm");
title.main = "birth_month";
assert.strictEqual(title.main, "Birth month");

Parser.config.capitalLinks = false; // Wiktionary
title = Parser.normalizeTitle("template:birth_ date:mm");
assert.strictEqual(title.main, "birth date:mm");
title.main = "birth_month";
assert.strictEqual(title.main, "birth month");
```

</details>

## ns

<details>
	<summary>✅ 展开</summary>

**type**: `number`  
[命名空间](https://www.mediawiki.org/wiki/Help:Namespaces)编号。在 [Mini](./Home#wikilint) 和 [Browser](./Home#浏览器版本) 版本中为只读属性。

```js
// ns
assert.strictEqual(Parser.normalizeTitle(":File:a", 10).ns, 6);
assert.strictEqual(Parser.normalizeTitle("File:a", 10).ns, 6);
assert.strictEqual(Parser.normalizeTitle("A", 10).ns, 10);
assert.strictEqual(Parser.normalizeTitle("../a", 10).ns, 0);
```

```js
// ns (main)
var title;
Parser.getConfig();
Parser.config.interwiki = ["mw"];
title = Parser.normalizeTitle("mw:File:a");
assert.strictEqual(title.ns, 6);
title.ns = 0;
assert.equal(title, "mw:A");
```

</details>

## prefix

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
命名空间标准前缀，只读。

```js
// prefix
assert.strictEqual(Parser.normalizeTitle("A").prefix, "");
assert.strictEqual(Parser.normalizeTitle("Wikipedia:A").prefix, "Project:");
```

```js
// prefix (main)
Parser.getConfig();
Parser.config.interwiki = ["mw"];
assert.strictEqual(Parser.normalizeTitle("mw:user:a").prefix, "User:");
```

</details>

## valid

<details>
	<summary>✅ 展开</summary>

**type**: `boolean`  
标题是否符合 [MediaWiki 规则](https://www.mediawiki.org/wiki/Manual:PAGENAMEE_encoding)。

```js
// valid
assert.ok(!Parser.normalizeTitle("").valid);
assert.ok(!Parser.normalizeTitle("#a").valid);
assert.ok(!Parser.normalizeTitle("<").valid);
assert.ok(!Parser.normalizeTitle("&#60;").valid);
assert.ok(!Parser.normalizeTitle("%3c").valid);
assert.ok(Parser.normalizeTitle("a#a<").valid);
assert.ok(!Parser.normalizeTitle("&amp;nbsp;").valid);
assert.ok(!Parser.normalizeTitle("&#x25;25").valid);
assert.ok(!Parser.normalizeTitle("::a").valid);
assert.ok(Parser.normalizeTitle(":a").valid);
assert.ok(!Parser.normalizeTitle("./a").valid);
assert.ok(!Parser.normalizeTitle("a/..").valid);
assert.ok(Parser.normalizeTitle("../a").valid);
assert.ok(!Parser.normalizeTitle("<nowiki/>a").valid);
assert.ok(Parser.normalizeTitle("{{a}}").valid);
assert.ok(!Parser.normalizeTitle("{{!}}").valid);
```

</details>

# Methods

## autoConvert

<details>
	<summary>展开</summary>

执行单向转换。这会修改 [`main`](#main) 属性。

```js
// autoConvert (main)
var title;
Parser.conversionTable.set("頁", "页");
Parser.conversionTable.set("首頁", "Main page");
Parser.conversionTable.set("首", "Head");
title = Parser.normalizeTitle("首頁");
title.autoConvert();
assert.strictEqual(title.main, "Main page");
```

</details>

## getDisplayTitle

<details>
	<summary>展开</summary>

*加入的版本：2.4.0*

**returns**: `string`  
规范的完整标题，只读。注意首字母将大写且下划线被替换为空格。

```js
// getDisplayTitle (main)
assert.strictEqual(
	Parser.normalizeTitle("user talk:a b").getDisplayTitle(),
	"User talk:A b",
);
```

</details>

## getFileUrl

<details>
	<summary>展开</summary>

*加入的版本：1.32.0*

**param**: `number | false` 宽度  
**param**: `number | false` 高度  
**returns**: `string`  
获取文件的 URL。

```js
// getFileUrl (main)
var title = Parser.normalizeTitle("File:A.jpg");
assert.strictEqual(
	title.getFileUrl(),
	"/wiki/Special%3ARedirect%2Ffile%2FA.jpg",
);
assert.strictEqual(
	title.getFileUrl(100),
	"/wiki/Special%3ARedirect%2Ffile%2FA.jpg?width=100",
);
assert.strictEqual(
	title.getFileUrl(false, 100),
	"/wiki/Special%3ARedirect%2Ffile%2FA.jpg?width=10000&height=100",
);
assert.strictEqual(
	title.getFileUrl(100, 100),
	"/wiki/Special%3ARedirect%2Ffile%2FA.jpg?width=100&height=100",
);
```

</details>

## getRedirection

<details>
	<summary>展开</summary>

*加入的版本：1.12.2*

**returns**: `[boolean, string]`  
检测标题是否是一个重定向，并获取目标标题。

```js
// getRedirection (main)
var title;
Parser.redirects.set("File:A", "File:B");
title = Parser.normalizeTitle("media:a");
assert.deepStrictEqual(title.getRedirection(), [true, "Media:B"]);
Parser.conversionTable.set("漢", "汉");
Parser.redirects.set("汉", "Chinese#Chinese");
title = Parser.normalizeTitle("漢");
assert.deepStrictEqual(title.getRedirection(), [true, "Chinese"]);
title = Parser.normalizeTitle("c");
assert.deepStrictEqual(title.getRedirection(), [false, "C"]);
```

</details>

## getTitle

<details>
	<summary>✅ 展开</summary>

*加入的版本：2.4.0*

**returns**: `string`  
规范的完整标题，只读。注意首字母将大写且空格被替换为下划线。

```js
// getTitle
assert.strictEqual(
	Parser.normalizeTitle("user talk:a b").getTitle(),
	"User_talk:A_b",
);
```

```js
// getTitle (main)
Parser.conversionTable.set("漢", "汉");
assert.strictEqual(Parser.normalizeTitle("漢").getTitle(), "汉");
Parser.redirects.set("汉", "Chinese#Chinese");
assert.strictEqual(Parser.normalizeTitle("漢").getTitle(), "Chinese");
Parser.config.interwiki = ["mw"];
assert.strictEqual(Parser.normalizeTitle("mw:a").getTitle(), "mw:A");
```

</details>

## getUrl

<details>
	<summary>✅ 展开</summary>

*加入的版本：1.10.0*

**returns**: `string`  
获取标题的 URL。

```js
// getUrl
var title;
Parser.config.articlePath = "/wiki/$1";
title = Parser.normalizeTitle("?/a#b");
assert.strictEqual(title.getUrl(), "/wiki/%3F%2Fa#b");
Parser.config.articlePath = "/wiki/";
title = Parser.normalizeTitle("?/a#b");
assert.strictEqual(title.getUrl(), "/wiki/%3F%2Fa#b");
Parser.config.articlePath = "/wiki";
title = Parser.normalizeTitle("?/a#b");
assert.strictEqual(title.getUrl(), "/wiki/%3F%2Fa#b");
title = Parser.normalizeTitle("x");
assert.strictEqual(title.getUrl(), "/wiki/X");
title = Parser.normalizeTitle("#<");
assert.strictEqual(title.getUrl(), "#%3C");
title = Parser.normalizeTitle("");
assert.strictEqual(title.getUrl(), "");
```

```js
// getUrl (main)
var title;
Parser.redirects.set("C", "D#C");
title = Parser.normalizeTitle("C");
assert.strictEqual(title.getUrl(), "/wiki/D#C");
```

</details>

## isRedirect

<details>
	<summary>展开</summary>

*加入的版本：1.39.1*

**returns**: `boolean`  
检测标题是否是一个重定向。

```js
// isRedirect (main)
var title;
Parser.redirects.set("File:A", "File:B");
title = Parser.normalizeTitle("media:a");
assert.strictEqual(title.isRedirect(), true);
Parser.conversionTable.set("漢", "汉");
Parser.redirects.set("汉", "Chinese#Chinese");
title = Parser.normalizeTitle("漢");
assert.strictEqual(title.isRedirect(), true);
title = Parser.normalizeTitle("c");
assert.strictEqual(title.isRedirect(), false);
```

</details>

## isTalkPage

<details>
	<summary>展开</summary>

*加入的版本：1.1.0*

**returns**: `boolean`  
是否是讨论页面。

```js
// isTalkPage (main)
var title = Parser.normalizeTitle("file talk:a.jpg");
assert.ok(title.isTalkPage());
title = Parser.normalizeTitle("file:a.jpg");
assert.ok(!title.isTalkPage());
```

</details>

## toBasePage

<details>
	<summary>展开</summary>

*加入的版本：1.1.0*

**returns**: `this`  
切换为上一级页面。

```js
// toBasePage (main)
var title = Parser.normalizeTitle("A/AA/AAA");
assert.equal(title.toBasePage(), "A/AA");
assert.equal(title, "A/AA");
assert.equal(title.toBasePage(), "A");
assert.equal(title, "A");
```

</details>

## toRootPage

<details>
	<summary>展开</summary>

*加入的版本：1.1.0*

**returns**: `this`  
切换为根页面。

```js
// toRootPage (main)
var title = Parser.normalizeTitle("A/AA/AAA");
assert.equal(title.toRootPage(), "A");
assert.equal(title, "A");
```

</details>

## toSubjectPage

<details>
	<summary>展开</summary>

*加入的版本：1.1.0*

**returns**: `this`  
切换为主页面。

```js
// toSubjectPage (main)
var title = Parser.normalizeTitle("file talk:a.jpg");
assert.equal(title.toSubjectPage(), "File:A.jpg");
assert.equal(title, "File:A.jpg");
```

</details>

## toTalkPage

<details>
	<summary>展开</summary>

*加入的版本：1.1.0*

**returns**: `this`  
切换为讨论页面。

```js
// toTalkPage (main)
var title = Parser.normalizeTitle("file:a.jpg");
assert.equal(title.toTalkPage(), "File_talk:A.jpg");
assert.equal(title, "File_talk:A.jpg");
```

</details>
