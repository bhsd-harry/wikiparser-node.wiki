- [Parser 简介](#parser-简介)
- [Properties](#properties)
	- [config](#config)
	- [i18n](#i18n)
- [Methods](#methods)
	- [getTool](#gettool)
	- [isInterwiki](#isinterwiki)
	- [normalizeTitle](#normalizetitle)
	- [parse](#parse)

# Parser 简介

程序的主入口是个名为 Parser 的对象。通常情况下，所有操作的第一步都是通过 [Parser.parse](#parse) 方法生成一个完整的语法树，然后再对语法树进行查询和修改，最后输出维基文本。  
✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser) 版本中可用。

```js
var Parser = require('wikiparser-node');
```

# Properties

## config

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
指定解析设置的绝对路径或相对于 wikiparser-node 的路径。预设的解析设置包含[中文维基百科](https://zh.wikipedia.org)、[萌娘百科](https://zh.moegirl.org.cn)和 [LLWiki](https://llwiki.org)。如需定制一个 MediaWiki 站点的解析设置，请参考 [`.schema.json`](../blob/main/config/.schema.json) 填入相关内容。

```js
assert.strictEqual(Parser.config, './config/default'); // 这是默认设置的相对路径
```
</details>

## i18n

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
指定[语法错误信息](./AstElement#lint)需要用到的 I18N 文件的绝对路径或相对于 wikiparser-node 的路径。默认语言为英文，其他预设的语言包含[简体中文](../blob/main/i18n/zh-hans.json)和[繁体中文](../blob/main/i18n/zh-hant.json)。

```js
Parser.i18n = './i18n/zh-hans';
var [error] = Parser.parse('{').lint();
assert.strictEqual(error.message, '孤立的"{"');
```
</details>

# Methods

## getTool

<details>
	<summary>展开</summary>

**type**: `() => typeof $`  
获取[批处理工具](./Tool)。
</details>

## isInterwiki

<details>
	<summary>展开</summary>

**type**: `(title: string) => RegExpMatchArray`  
判断指定的标题是否是跨维基。注意使用默认的解析设置时不会包含任何跨维基的信息，所以结果总是为 `false`。

```js
Parser.config = './config/moegirl'; // 跨维基前缀依赖每个MediaWiki站点具体的设定
assert.deepStrictEqual(Parser.isInterwiki('zhwp:首页'), Object.assign(['zhwp:', 'zhwp'], {
    index: 0, input: 'zhwp:首页', groups: undefined,
}));
```
</details>

## normalizeTitle

<details>
	<summary>✅ 展开</summary>

**type**: `(title: string, defaultNs?: number) => Title`  
规范化页面标题。注意使用默认的解析设置时不会包含任何跨维基的信息，所以结果中的 `interwiki` 属性总是为空字符串。

```js
Parser.config = './config/moegirl'; // 跨维基前缀依赖每个MediaWiki站点具体的设定
assert.deepStrictEqual({...Parser.normalizeTitle('lang#注释', 10)}, {
    title: 'Template:Lang',
    main: 'Lang',
    prefix: 'Template:',
    ns: 10,
    interwiki: '',
    fragment: '注释',
    valid: true,
    encoded: false,
});
assert.deepStrictEqual({...Parser.normalizeTitle('zhwp:首页')}, {
    title: 'zhwp:首页',
    main: '首页',
    prefix: '',
    ns: 0,
    interwiki: 'zhwp',
    fragment: undefined,
    valid: true,
    encoded: false,
});
```
</details>

## parse

<details>
	<summary>展开</summary>

**type**: `(wikitext: string, include?: boolean) => Token`  
解析维基文本。
</details>
