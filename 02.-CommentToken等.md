# 简介
本页面介绍几类不可见 Token，包括 HTML 注释、`<noinclude>`和`<includeonly>`。

# CommentToken
HTML 注释。

## 实例属性<a id="commenttoken.instance.properties"></a>

**closed**: boolean<a id="commenttoken.closed"></a>
- 是否闭合。

```js
var root = Parser.parse('<!-- text'),
    comment = root.firstChild;
assert(comment.closed === false);
```

# NoincludeToken
`<noinclude>`。

# IncludeToken
`<includeonly>`。