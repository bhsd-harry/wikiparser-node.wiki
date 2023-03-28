# TranscludeToken
模板或魔术字。

## 实例属性<a id="transcludetoken.instance.properties"></a>

**name**: string<a id="transcludetoken.name"></a>  
- 模板名（含名字空间）或魔术字。

```js
var root = Parser.parse('{{a}}{{!}}'),
    template = root.firstChild,
    magicWord = root.lastChild;
assert.strictEqual(template.name, 'Template:A');
assert.strictEqual(magicWord.name, '!');
```

**modifier**: string<a id="transcludetoken.modifier"></a>  
- subst 和 safesubst 等，包含 `:`。

```js
var root = Parser.parse('<includeonly>{{subst:REVISIONUSER}}</includeonly>', true),
    magicWord = root.querySelector('magic-word');
assert.strictEqual(magicWord.modifier, 'subst:');
```

## 原型方法<a id="transcludetoken.prototype.methods"></a>

**subst**(): void<a id="transcludetoken.subst"></a>  
**safesubst**(): void<a id="transcludetoken.safesubst"></a>  
- 将引用方式修改为替换引用。

```js
var root = Parser.parse('{{a}}{{!}}'),
    template = root.firstChild,
    magicWord = root.lastChild;
template.subst();
magicWord.safesubst();
assert.strictEqual(root.toString(), '{{subst:a}}{{safesubst:!}}');
```

**getAllArgs**(): [ParameterToken](./08.-ParameterToken)[]<a id="transcludetoken.getallargs"></a>  
- 获取所有参数。

```js
var root = Parser.parse('{{a|b|c=1}}{{#invoke:d|e|f|g=1}}'),
    template = root.firstChild,
    invoke = root.lastChild;
assert.deepStrictEqual(template.getAllArgs(), template.children.slice(1));
assert.deepStrictEqual(invoke.getAllArgs(), invoke.children.slice(3));
```

**getAnonArgs**(): [ParameterToken](./08.-ParameterToken)[]<a id="transcludetoken.getanonargs"></a>  
- 获取所有匿名参数。

```js
var root = Parser.parse('{{a|b|c=1}}{{#invoke:d|e|f|g=1}}{{#if:x|y|z}}'),
    [template, invoke, magicWord] = root.children;
assert.deepStrictEqual(template.getAnonArgs(), template.children.slice(1, 2));
assert.deepStrictEqual(invoke.getAnonArgs(), invoke.children.slice(3, 4));
assert.deepStrictEqual(magicWord.getAnonArgs(), magicWord.children.slice(1)); // 除#invoke外的魔术字的参数总是视为匿名参数
```

**getArgs**(key: string\|number): Set\<[ParameterToken](./08.-ParameterToken)><a id="transcludetoken.getargs"></a>  
- 获取指定名称的参数（含重复），注意顺序可能不固定。

```js
var root = Parser.parse('{{a|b|1=c}}{{#invoke:d|e|f|1=g}}'),
    template = root.firstChild,
    invoke = root.lastChild;
assert.deepStrictEqual(template.getArgs(1), new Set(template.children.slice(1)));
assert.deepStrictEqual(invoke.getArgs(1), new Set(invoke.children.slice(3)));
```

**hasArg**(key: string\|number): boolean<a id="transcludetoken.hasarg"></a>  
- 是否带有指定参数。

```js
var root = Parser.parse('{{a|b|c=1}}{{#invoke:d|e|f|g=1}}'),
    template = root.firstChild,
    invoke = root.lastChild;
assert(template.hasArg(1) === true);
assert(template.hasArg('c') === true);
assert(invoke.hasArg(1) === true);
assert(invoke.hasArg('g') === true);
```

**getArg**(key: string\|number): [ParameterToken](./08.-ParameterToken)<a id="transcludetoken.getarg"></a>  
- 获取指定名称的有效参数（即最后一个）。

```js
var root = Parser.parse('{{a|b|1=c}}{{#invoke:d|e|1=f|g}}'),
    template = root.firstChild,
    invoke = root.lastChild;
assert.strictEqual(template.getArg(1), template.lastChild);
assert.strictEqual(invoke.getArg(1), invoke.lastChild);
```

**removeArg**(key: string\|number): void<a id="transcludetoken.removearg"></a>  
- 移除指定名称的参数（含重复）。

```js
var root = Parser.parse('{{a|b|1=c}}{{#invoke:d|e|f|1=g}}'),
    template = root.firstChild,
    invoke = root.lastChild;
template.removeArg(1);
invoke.removeArg(1);
assert.strictEqual(root.toString(), '{{a}}{{#invoke:d|e}}');
```

**getKeys**(): string[]<a id="transcludetoken.getkeys"></a>  
- 获取所有参数名。

```js
var root = Parser.parse('{{a|b=1|c=2}}{{#invoke:d|e|f=1|g=2}}'),
    template = root.firstChild,
    invoke = root.lastChild;
assert.deepStrictEqual(template.getKeys(), ['b', 'c']);
assert.deepStrictEqual(invoke.getKeys(), ['f', 'g']);
```

**getValues**(key: string\|number): string[]<a id="transcludetoken.getvalues"></a>  
- 获取指定名称的参数值（含重复）。

```js
var root = Parser.parse('{{a|b|1=c}}{{#invoke:d|e|f|1=g}}'),
    template = root.firstChild,
    invoke = root.lastChild;
assert.deepStrictEqual(template.getValues(1), ['b', 'c']);
assert.deepStrictEqual(invoke.getValues(1), ['f', 'g']);
```

**getValue**(key: string\|number): string<a id="transcludetoken.getvalue"></a>  
- 获取指定名称的有效参数值（即最后一个）。

```js
var root = Parser.parse('{{a|b|1= c }}{{#invoke:d|e|1=f| g }}'),
    template = root.firstChild,
    invoke = root.lastChild;
assert.strictEqual(template.getValue(1), 'c'); // 模板的命名参数不保留首尾的空白字符
assert.strictEqual(invoke.getValue(1), ' g '); // #invoke魔术字保留匿名参数首位的空白字符
```

**newAnonArg**(val: any): void<a id="transcludetoken.newanonarg"></a>  
- 在末尾添加新的匿名参数。

```js
var root = Parser.parse('{{a|b}}{{#invoke:d|e}}'),
    template = root.firstChild,
    invoke = root.lastChild;
template.newAnonArg(' c ');
invoke.newAnonArg(' f ');
assert.strictEqual(root.toString(), '{{a|b| c }}{{#invoke:d|e| f }}');
```

**setValue**(key: string, value: any): void<a id="transcludetoken.setvalue"></a>  
- 修改或新增参数。

```js
var root = Parser.parse('{{a|b}}{{#invoke:e|f|g=3}}'),
    template = root.firstChild,
    invoke = root.lastChild;
template.setValue('1', ' c ');
template.setValue('d', ' 2 ');
invoke.setValue('g', ' 4 ');
assert.strictEqual(root.toString(), '{{a| c |d= 2 }}{{#invoke:e|f|g= 4 }}');
```

**anonToNamed**(): void<a id="transcludetoken.anontonamed"></a>  
- 将所有匿名参数修改为对应的命名参数。

```js
var root = Parser.parse('{{a| b | c }}{{#invoke:d|e| f }}'),
    template = root.firstChild,
    invoke = root.lastChild;
template.anonToNamed();
invoke.anonToNamed();
assert.strictEqual(root.toString(), '{{a|1= b |2= c }}{{#invoke:d|e|1= f }}'); // 注意改成命名参数后会参数值的首尾空白字符失效
```

**replaceTemplate**(title: string): void<a id="transcludetoken.replacetemplate"></a>  
- 更换模板，但保留参数。

```js
var root = Parser.parse('{{a|b|c=1}}'),
    template = root.firstChild;
template.replaceTemplate('aa');
assert.strictEqual(root.toString(), '{{aa|b|c=1}}');
```

**replaceModule**(title: string): void<a id="transcludetoken.replacemodule"></a>  
- 更换模块，但保留调用函数名和参数。

```js
var root = Parser.parse('{{#invoke:a|b|c=1|d}}'),
    lua = root.firstChild;
lua.replaceModule('aa');
assert.strictEqual(root.toString(), '{{#invoke:aa|b|c=1|d}}');
```

**replaceFunction**(func: string): void<a id="transcludetoken.replacefunction"></a>  
- 更换模块调用函数，但保留模块名和参数。

```js
var root = Parser.parse('{{#invoke:a|b|c=1|d}}'),
    lua = root.firstChild;
lua.replaceFunction('bb');
assert.strictEqual(root.toString(), '{{#invoke:a|bb|c=1|d}}');
```

**hasDuplicatedArgs**(): number<a id="transcludetoken.hasduplicatedargs"></a>  
- 重复参数计数。

```js
var root = Parser.parse('{{a||1=}}'),
    template = root.firstChild;
assert.strictEqual(template.hasDuplicatedArgs(), 1);
```

**getDuplicatedArgs**(): \[string, [ParameterToken](./08.-ParameterToken)[]][]<a id="transcludetoken.getduplicatedargs"></a>  
- 获取全部重复参数，注意顺序可能不固定。

```js
var root = Parser.parse('{{a||1=}}'),
    template = root.firstChild;
assert.deepStrictEqual(template.getDuplicatedArgs(), [['1', template.getAllArgs()]]);
```

**fixDuplication**(): string[]<a id="transcludetoken.fixduplication"></a>  
- 尝试修复重复参数，返回值为无法修复的参数名列表。

```js
var root = Parser.parse('{{a|b|1=|1=c}}'),
    template = root.firstChild;
assert.deepStrictEqual(template.fixDuplication(), ['1']);
assert.strictEqual(root.toString(), '{{a|b|1=c}}');
```

**escapeTables**(): this<a id="transcludetoken.escapetables"></a>  
- 如果内部包含疑似未转义的表格语法且因此造成了重复参数，则对这些表格进行转义。

```js
var root = Parser.parse('{{a|b=c\n{|\n|rowspan=2|d\n|rowspan=2|e\n|}}}'),
    template = root.firstChild;
template.escapeTables();
assert.strictEqual(root.toString(), '{{a|b=c\n{{(!}}\n{{!}}rowspan=2{{!}}d\n{{!}}rowspan=2{{!}}e\n{{!}}}}}');
```