# CategoryToken
分类。这个类继承了 [LinkToken](./13.-LinkToken) 类。

## 实例属性<a id="categorytoken.instance.properties"></a>

**sortkey**: string<a id="categorytoken.sortkey"></a>  
- 分类关键字。

```js
var root = Parser.parse('[[category:a|*]]'),
    category = root.firstChild;
assert.strictEqual(category.sortkey, '*');
```

## 原型方法<a id="categorytoken.prototype.methods"></a>

**setSortkey**(text: string): void<a id="categorytoken.setsortkey"></a>  
- 修改分类关键字，实际上就是 [setLinkText](./13.-LinkToken#linktoken.setlinktext) 方法的别名。

```js
var root = Parser.parse('[[category:a]]'),
    category = root.firstChild;
category.setSortkey('*');
assert.strictEqual(root.toString(), '[[category:a|*]]');
````
</details>