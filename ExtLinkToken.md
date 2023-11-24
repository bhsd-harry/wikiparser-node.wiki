# ExtLinkToken
`[]`内的外部链接。这个类同时混合了 [MagicLinkToken](#magiclinktoken) 类的方法和原型属性。

## 原型属性<a id="extlinktoken.prototype.properties"></a>

**innerText**: string<a id="extlinktoken.innertext"></a>  
- 链接显示文字。未指定链接显示文字时会根据页面源代码能直接识别的外部链接推测显示文字。

```js
var root = Parser.parse('[//a][//b bb][//c]'),
    [a, b, c] = root.children;
assert.strictEqual(a.innerText, '[1]');
assert.strictEqual(b.innerText, 'bb');
assert.strictEqual(c.innerText, '[2]');
```

## 原型方法<a id="extlinktoken.prototype.methods"></a>

**setLinkText**(text: string): void<a id="extlinktoken.setlinktext"></a>  
- 修改外链文本。

```js
var root = Parser.parse('[//example.org example]'),
    extlink = root.firstChild;
extlink.setLinkText('non-whitespace'); // 注意不能使用这个方法清空外链文本
assert.strictEqual(root.toString(), '[//example.org non-whitespace]');
```
