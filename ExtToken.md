# ExtToken
扩展标签。这个类同时混合了 [AttributesToken](./04.-attrsibutesToken) 类的方法。

## 实例属性<a id="exttoken.instance.properties"></a>

**selfClosing**: boolean<a id="exttoken.selfclosing"></a>  
- 是否自封闭。

```js
var root = Parser.parse('<ref/>'),
    ref = root.firstChild;
assert(ref.selfClosing === true);
```

**name**: string<a id="exttoken.name"></a>  
- 小写的标签名。

```js
var root = Parser.parse('<REF/>'),
    ref = root.firstChild;
assert.strictEqual(ref.name, 'ref');
```

## 原型属性<a id="exttoken.prototype.properties"></a>

**innerText**: string<a id="exttoken.innertext"></a>  
- 标签内部可见文本。

```js
var root = Parser.parse('<pre id="pre"><!-- --></pre><poem class="poem"><!-- --></poem>'),
    [pre, poem] = root.children;
assert.strictEqual(pre.innerText, '<!-- -->');
assert.strictEqual(poem.innerText, '');
```

**clientHeight**: number<a id="exttoken.clientheight"></a>  
**clientWidth**: number<a id="exttoken.clientWidth"></a>  
- 标签内部可见文本的行高和最后一行的列宽，参见[IncludeToken](./02-CommentToken等#includetoken.clientheight)。

# GalleryToken
`<gallery>`扩展标签内部。

## 原型方法<a id="gallerytoken.prototype.methods"></a>

**insertImage**(file: string, i: number): [GalleryImageToken](./15.-FileToken和GalleryImageToken#galleryimagetoken)<a id="gallerytoken.insertimage"></a>  
- 插入一张图片。

```js
var root = Parser.parse('<gallery>a.jpg</gallery>'),
    gallery = root.querySelector('ext-inner#gallery');
gallery.insertImage('b.png', 0);
assert.strictEqual(root.toString(), '<gallery>b.png\na.jpg</gallery>');
```