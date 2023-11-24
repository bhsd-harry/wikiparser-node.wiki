# FileToken
文件。这个类继承了 [LinkToken](./13.-LinkToken) 类。

## 原型属性<a id="filetoken.prototype.properties"></a>

**link**: string\|Title<a id="filetoken.link"></a>  
- 链接目标。

```js
var root = Parser.parse("[[file:a|link=[[talk:b]]]]"),
    file = root.firstChild;
assert.deepStrictEqual(file.link, root.normalizeTitle('Talk:B'));
file.link = '//c';
assert.strictEqual(root.toString(), '[[file:a|link=//c]]');
```

**size**: {width: string, height: string}<a id="filetoken.size"></a>  
- 图片尺寸。

```js
var root = Parser.parse('[[file:a|x1px]]'),
    file = root.firstChild;
assert.deepStrictEqual(file.size, {width: '', height: '1'});
```

**width**: number<a id="filetoken.width"></a>  
- 图片宽度。

```js
var root = Parser.parse('[[file:a|1x1px]]'),
    file = root.firstChild;
assert.strictEqual(file.width, '1');
file.width = undefined;
assert.strictEqual(root.toString(), '[[file:a|x1px]]');
```

**height**: number<a id="filetoken.height"></a>  
- 图片高度。

```js
var root = Parser.parse('[[file:a|1x1px]]'),
    file = root.firstChild;
assert.strictEqual(file.height, '1');
file.height = undefined;
assert.strictEqual(root.toString(), '[[file:a|1px]]');
```

## 原型方法<a id="filetoken.prototype.methods"></a>

**getAllArgs**(): [ImageParameterToken](./16.-ImageParameterToken)[]<a id="filetoken.getallargs"></a>  
- 获取所有图片参数，类似 [TranscludeToken.getAllArgs](./07.-TranscludeToken#transcludetoken.getallargs) 方法。

```js
var root = Parser.parse('[[file:a|thumb|1px|link=b|alt=c|d]]'),
    file = root.firstChild;
assert.deepStrictEqual(file.getAllArgs(), file.children.slice(1));
```

**getFrameArgs**(): [ImageParameterToken](./16.-ImageParameterToken)[]<a id="filetoken.getframeargs"></a>  
- 获取图片框架参数，即`缩略图`、`无框`、`有框`等。每张图片只有第 **1** 个框架参数会生效。

```js
var root = Parser.parse('[[file:a|thumb|1px|link=b|alt=c|d]]'),
    file = root.firstChild;
assert.deepStrictEqual(file.getFrameArgs(), file.children.slice(1, 2));
```

**getArgs**(key: string): [ImageParameterToken](./16.-ImageParameterToken)[]><a id="filetoken.getargs"></a>  
- 获取指定的图片参数，类似 [TranscludeToken.getArgs](./07.-TranscludeToken#transcludetoken.getargs) 方法。

```js
var root = Parser.parse('[[file:a|link=b|链接=c]]'), // 这里故意使用一个错误语法的例子，请勿模仿
    file = root.firstChild;
assert.deepStrictEqual(file.getArgs('link'), file.children.slice(1));
```

**hasArg**(key: string): boolean<a id="filetoken.hasarg"></a>  
- 是否带有指定的图片参数，类似 [TranscludeToken.hasArg](./07.-TranscludeToken#transcludetoken.hasarg) 方法。

```js
var root = Parser.parse('[[file:a|b]]'),
    file = root.firstChild;
assert(file.hasArg('caption') === true);
```

**getArg**(key: string): [ImageParameterToken](./16.-ImageParameterToken)<a id="filetoken.getarg"></a>  
- 获取最后一个指定的图片参数，类似 [TranscludeToken.getArg](./07.-TranscludeToken#transcludetoken.getarg) 方法。

```js
var root = Parser.parse('[[file:a|link=b|链接=c]]'), // 这里故意使用一个错误语法的例子，请勿模仿
    file = root.firstChild;
assert.strictEqual(file.getArg('link'), file.lastChild);
```

**removeArg**(key: string): void<a id="filetoken.removearg"></a>  
- 移除指定的图片参数，类似 [TranscludeToken.removeArg](./07.-TranscludeToken#transcludetoken.removearg) 方法。

```js
var root = Parser.parse('[[file:a|link=b|链接=c]]'), // 这里故意使用一个错误语法的例子，请勿模仿
    file = root.firstChild;
file.removeArg('link');
assert.strictEqual(root.toString(), '[[file:a]]');
```

**getKeys**(): string[]<a id="filetoken.getkeys"></a>  
- 获取所有图片参数名，类似 [TranscludeToken.getKeys](./07.-TranscludeToken#transcludetoken.getkeys) 方法，但允许重复。

```js
var root = Parser.parse('[[file:a|thumb|1px|link=b|alt=c|d]]'),
    file = root.firstChild;
assert.deepStrictEqual(file.getKeys(), ['thumbnail', 'width', 'link', 'alt', 'caption']);
```

**getValue**(key: string): string\|true<a id="filetoken.getvalue"></a>  
- 获取指定的图片参数值，类似 [TranscludeToken.getValue](./07.-TranscludeToken#transcludetoken.getvalue) 方法。

```js
var root = Parser.parse('[[file:a|thumb|100px]]'),
    file = root.firstChild;
assert(file.getValue('thumbnail') === true);
assert.strictEqual(file.getValue('width'), '100');
```

**setValue**(key: string, value: string\|boolean): void<a id="filetoken.setvalue"></a>  
- 修改或设置指定的图片参数，类似 [TranscludeToken.setValue](./07.-TranscludeToken#transcludetoken.setvalue) 方法。

```js
var root = Parser.parse('[[file:a|thumb]]'),
    file = root.firstChild;
file.setValue('thumbnail', false);
file.setValue('width', '100');
file.setValue('framed', true);
assert.strictEqual(root.toString(), '[[file:a|100px|framed]]');
```
