# ImageParameterToken
图片参数。

## 原型属性<a id="imageparametertoken.prototype.properties"></a>

**link**: string\|Title<a id="imageparametertoken.link"></a>  
- 链接目标。如果是`link`参数会有此属性。

```js
var root = Parser.parse('<gallery>a|link= category : b </gallery>'),
    link = root.querySelector('image-parameter');
assert.deepStrictEqual(link.link, root.normalizeTitle('Category:B'));
link.link = '//c';
assert.strictEqual(root.toString(), '<gallery>a|link=//c</gallery>');
```

**size**: {width: string, height: string}<a id="imageparametertoken.size"></a>  
**width**: number<a id="imageparametertoken.width"></a>  
**height**: number<a id="imageparametertoken.height"></a>  
- 图片尺寸。如果是大小参数会有此属性，另外这样的参数不会出现在[GalleryImageToken](./15.-FileToken和GalleryImageToken#galleryimagetoken)的子节点中。

```js
var root = Parser.parse('[[file:a|x1px]]'),
    width = root.querySelector('image-parameter');
assert.deepStrictEqual(width.size, {width: '', height: '1'});
assert.strictEqual(width.width, '');
assert.strictEqual(width.height, '1');
width.width = 1;
assert.strictEqual(root.toString(), '[[file:a|1x1px]]');
```

**value**: string\|true<a id="imageparametertoken.value"></a>  
- 参数值。实际上获得自[getValue](#imageparametertoken.getvalue)方法。

```js
var root = Parser.parse('[[file:a|thumb|100px]]'),
    [thumbnail, width] = root.querySelectorAll('image-parameter');
assert(thumbnail.value === true);
assert.strictEqual(width.value, '100');
```

## 原型方法<a id="imageparametertoken.prototype.methods"></a>

**getValue**(): string\|true<a id="imageparametertoken.getvalue"></a>  
- 获取图片参数值，类似 [ParameterToken.getValue](./08.-ParameterToken#parametertoken.getvalue) 方法。

```js
var root = Parser.parse('[[file:a|thumb|100px]]'),
    [thumbnail, width] = root.querySelectorAll('image-parameter');
assert(thumbnail.getValue() === true);
assert.strictEqual(width.getValue(), '100');
```

**setValue**(value: string\|true): void<a id="imageparametertoken.setvalue"></a>  
- 修改或移除图片参数，类似 [ParameterToken.setValue](./08.-ParameterToken#parametertoken.setvalue) 方法。

```js
var root = Parser.parse('[[file:a|thumb|100px]]'),
    [thumbnail, width] = root.querySelectorAll('image-parameter');
thumbnail.setValue(false);
width.setValue('x100');
assert.strictEqual(root.toString(), '[[file:a|x100px]]');
```