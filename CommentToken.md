# 简介
HTML 注释。

## 实例属性<a id="commenttoken.instance.properties"></a>

**closed**: boolean<a id="commenttoken.closed"></a>  
- 是否闭合。

```js
var root = Parser.parse('<!-- text'),
    comment = root.firstChild;
assert(comment.closed === false);
```

## 原型属性<a id="commenttoken.prototype.properties"></a>

**innerText**: string<a id="commenttoken.innertext"></a>  
- 标签内部文本（总是不可见）。

```js
var root = Parser.parse('<!-- a -->'),
    comment = root.firstChild;
assert.strictEqual(comment.innerText, ' a ');
```
