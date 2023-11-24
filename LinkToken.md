# LinkToken
内链，包括跨维基链接。

## 实例属性<a id="linktoken.instance.properties"></a>

**name**: string<a id="linktoken.name"></a>  
- 规范化的目标页面名称。

```js
var root = Parser.parse('[[:文件:a]]'),
    link = root.firstChild;
assert.strictEqual(link.name, 'File:A');
```

**selfLink**: boolean<a id="linktoken.selflink"></a>  
- 是否是 selfLink。

```js
var root = Parser.parse('[[#a]]'),
    link = root.firstChild;
assert(link.selfLink === true);
```

**fragment**: string<a id="linktoken.fragment"></a>  
- URL 解码后的 fragment。

```js
var root = Parser.parse('[[#.7B.7D]]'), // 兼容 MediaWiki 式的 fragment 编码
    link = root.firstChild;
assert.strictEqual(link.fragment, '{}');
```

**interwiki**: string<a id="linktoken.interwiki"></a>  
- 跨维基前缀。

```js
Parser.config = './config/llwiki'; // 跨维基前缀依赖每个MediaWiki站点具体的设定
var root = Parser.parse('[[zhwiki:a]]'),
    link = root.firstChild;
assert.strictEqual(link.interwiki, 'zhwiki');
```

## 原型属性<a id="linktoken.prototype.properties"></a>

**innerText**: string<a id="linktoken.innertext"></a>  
- 链接显示文字。

```js
var root = Parser.parse('[[ : a ]][[b|<!-- -->\nc\n]]'),
    [a, b] = root.children;
assert.strictEqual(a.innerText, ' a '); // 未指定链接显示文字时会自动移除标题开头的':'
assert.strictEqual(b.innerText, '\nc\n');
```

## 原型方法<a id="linktoken.prototype.methods"></a>

**setTarget**(link: string): void<a id="linktoken.settarget"></a>  
- 修改内链目标。

```js
var root = Parser.parse('[[a]]'),
    link = root.firstChild;
link.setTarget('b');
assert.strictEqual(root.toString(), '[[:b]]'); // 自动在开头添加':'
```

**setLangLink**(lang: string, link: string): void<a id="linktoken.setlanglink"></a>  
- 修改为跨语言链接。

```js
Parser.config = './config/moegirl'; // 跨语言链接依赖每个MediaWiki站点具体的设定
var root = Parser.parse('[[a]]'),
    link = root.firstChild;
link.setLangLink('en', 'b');
assert.strictEqual(root.toString(), '[[en:b]]'); // 与setTarget方法不同，开头没有':'
```

**setFragment**(fragment: string): void<a id="linktoken.setfragment"></a>  
- 不改变目标页面，仅修改 fragment。

```js
var root = Parser.parse('[[:file:a]]'),
    link = root.firstChild;
link.setFragment('b');
assert.strictEqual(root.toString(), '[[:File:A#b]]'); // 这个方法会同时规范化页面名
```

**asSelfLink**(fragment?: string): void<a id="linktoken.asselflink"></a>  
- 当原链接带有或指定 fragment 时，将内链修改为 selfLink 格式。

```js
var root = Parser.parse('[[a#b]]'),
    link = root.firstChild;
link.asSelfLink();
assert.strictEqual(root.toString(), '[[#b]]');
```

**setLinkText**(linkText: string)<a id="linktoken.setlinktext"></a>  
- 修改链接文本。

```js
var root = Parser.parse('[[a]]'),
    link = root.firstChild;
link.setLinkText('b');
assert.strictEqual(root.toString(), '[[a|b]]');
link.removeAt(1); // 若要移除链接文本，直接使用removeAt方法即可
assert.strictEqual(root.toString(), '[[a]]');
```

**pipeTrick**(): void<a id="linktoken.pipetrick"></a>  
- 模拟解析器预转换的 pipe trick。

```js
var root = Parser.parse('[[help:a (b)]]'),
    link = root.firstChild;
link.pipeTrick();
assert.strictEqual(root.toString(), '[[help:a (b)|a]]');
```