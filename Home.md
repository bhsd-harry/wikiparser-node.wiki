# 简介
wikiparser-node 是一款由 Bhsd 开发的基于 [Node.js](https://nodejs.org/en/) 环境的离线[维基文本](https://www.mediawiki.org/wiki/Wikitext)语法解析器，可以解析绝大部分的维基语法并生成[语法树](https://en.wikipedia.org/wiki/Abstract_syntax_tree)，还可以很方便地对语法树进行查询和修改，最后返回修改后的维基文本。语法树的每个节点对应一个仿照 [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) 类设计的类 [Token](/bhsd-harry/wikiparser-node/wiki/01.-Token)。本 Wiki 将依次介绍不同维基语法对应的各类 Token 可用的属性和方法。

# Parser
首先介绍解析工具的入口。通常情况下，所有操作的第一步都是通过 [Parser.parse](#parser.parse) 方法生成一个完整的语法树，然后再对语法树进行查询和修改，最后输出维基文本。

```js
var Parser = require('wikiparser-node');
```

## 属性<a id="parser.properties"></a>

**config**: string<a id="parser.config"></a>  
- 指定解析设置 JSON 文件的相对或绝对路径。

```js
assert.strictEqual(Parser.config, './config/default'); // 这是默认设置的相对路径
```

## 方法<a id="parser.methods"></a>

**parse**(wikitext: string, include?: boolean = false): [Token](/bhsd-harry/wikiparser-node/wiki/01.-Token#token)<a id="parser.parse"></a>  
- 解析维基文本。

```js
var wikitext = '<includeonly>include</includeonly><noinclude>noinclude</noinclude>',
    include = Parser.parse(wikitext, true),
    noinclude = Parser.parse(wikitext);
assert.strictEqual(include.text(), 'include'); // Token.text()方法只保留有效部分，详见[01. Token]页面
assert.strictEqual(noinclude.text(), 'noinclude');
```

**isInterwiki**(title: string): RegExpMatchArray<a id="parser.isinterwiki"></a>  
- 指定的标题是否是跨维基。

```js
Parser.config = './config/llwiki'; // 跨维基前缀依赖每个MediaWiki站点具体的设定
assert(Boolean(Parser.isInterwiki('zhwiki:首页')));
```

**normalizeTitle**(title: string, defaultNs?: number = 0): Title<a id="parser.normalizetitle"></a>  
- 规范化页面标题。

```js
var title = {
    title: 'Template:Lj',
    main: 'Lj',
    prefix: 'Template:',
    ns: 10,
    interwiki: '',
    fragment: undefined,
    valid: true,
    encoded: false,
};
assert.deepStrictEqual(structuredClone(Parser.normalizeTitle('lj', 10)), title);
```

**getTool**(): typeof [$](/bhsd-harry/wikiparser-node/wiki/21.-$-(tokencollection))<a id="parser.gettool"></a>  
- 加载[批量操作工具](/bhsd-harry/wikiparser-node/wiki/21.-$-(tokencollection))。