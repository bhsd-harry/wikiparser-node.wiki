# ConverterToken
转换。

## 原型属性<a id="convertertoken.prototype.properties"></a>

**noConvert**: boolean<a id="convertertoken.noconvert"></a>  
- 是否不会转换。

```js
var root = Parser.parse('-{简体}-'),
    converter = root.firstChild;
assert(converter.noConvert === true);
```

## 原型方法<a id="convertertoken.prototype.methods"></a>

**getAllFlags**(): Set\<string><a id="convertertoken.getallflags"></a>  
- 获取所有转换 flag，包括无效的。

```js
var root = Parser.parse('-{zh-hans;zh-hant|}-'),
    converter = root.firstChild;
assert.deepStrictEqual(converter.getAllFlags(), new Set(['zh-hans', 'zh-hant']));
```

**getEffectiveFlags**(): Set\<string><a id="convertertoken.geteffectiveflags"></a>  
- 解析有效的转换 flag。

```js
var root = Parser.parse('-{}-'),
    converter = root.firstChild;
assert.deepStrictEqual(converter.getEffectiveFlags(), new Set(['S']));
```

**hasFlag**(flag: string): boolean<a id="convertertoken.hasflag"></a>  
- 是否包含 flag，即使可能是无效 flag。

```js
var root = Parser.parse('-{R|}-'),
    converter = root.firstChild;
assert(converter.hasFlag('R') === true);
```

**hasEffectiveFlag**(flag: string): boolean<a id="convertertoken.haseffectiveflag"></a>  
- 是否包含某有效 flag。

```js
var root = Parser.parse('-{}-'),
    converter = root.firstChild;
assert(converter.hasEffectiveFlag('S') === true);
```

**removeFlag**(flag: string): void<a id="convertertoken.removeflag"></a>  
- 移除 flag，可能原本就是无效的 flag。

```js
var root = Parser.parse('-{R|}-'),
    converter = root.firstChild;
converter.removeFlag('R');
assert.strictEqual(root.toString(), '-{}-');
```

**setFlag**(flag: string): void<a id="convertertoken.setflag"></a>  
- 添加指定 flag，可能是无效 flag。

```js
var root = Parser.parse('-{}-'),
    converter = root.firstChild;
converter.setFlag('R');
assert.strictEqual(root.toString(), '-{R|}-');
```

**toggleFlag**(flag: string): void<a id="convertertoken.toggleflag"></a>  
- 改变某 flag 的有无，可能是无效 flag。

```js
var root = Parser.parse('-{R|}-'),
    converter = root.firstChild;
converter.toggleFlag('R');
converter.toggleFlag('D');
assert.strictEqual(root.toString(), '-{D|}-');
```