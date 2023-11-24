# MagicLinkToken
自由外链。

## 原型属性<a id="magiclinktoken.prototype.properties"></a>

**protocol**: string<a id="magiclinktoken.protocol"></a>  
- 外链协议。

```js
var root = Parser.parse('ftp://example.org'),
    magiclink = root.firstChild;
assert.strictEqual(magiclink.protocol, 'ftp://');
magiclink.protocol = 'https://';
assert.strictEqual(root.toString(), 'https://example.org');
```

## 原型方法<a id="magiclinktoken.prototype.methods"></a>

**getUrl**(): URL<a id="magiclinktoken.geturl"></a>  
- 生成一个 URL 对象，以方便解析和修改外链目标。

**setTarget**(url: string\|URL): void<a id="magiclinktoken.settarget"></a>  
- 修改外链目标。可以和 [getUrl](#magiclinktoken.geturl) 方法联合使用（见以下示例）。

```js
var root = Parser.parse('https://www.mediawiki.org/wiki/Manual:Parser.php'),
    magiclink = root.firstChild,
    url = magiclink.getUrl();
url.searchParams.set('action', 'info');
magiclink.setTarget(url);
assert.strictEqual(root.toString(), 'https://www.mediawiki.org/wiki/Manual:Parser.php?action=info');
```
