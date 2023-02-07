# 选择器
Token 选择器的设计仿照了 [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors) 和 [jQuery](https://api.jquery.com/category/selectors/) 的选择器。

**type**<a id="selector.type"></a>  
- 类比 CSS 元素选择器。

```js
var root = Parser.parse(wikitext);
assert(root.matches('root') === true)
```

**name**<a id="selector.name"></a>  
- 类比 CSS id 选择器。

```js
var root = Parser.parse('<ref/>'),
    ref = root.firstChild;
assert(ref.matches('#ref') === true);
```

**属性**<a id="selector.attribute"></a>  
- 类比 CSS 属性选择器。

```js
var root = Parser.parse('<!-- --><ref name="ab-c" class="class1 class2"/>'),
    comment = root.firstChild,
    attr = root.querySelector('ext-attrs');
assert(comment.matches('[closed]') === true); // 非 AttributesToken 的属性选择器对应自身属性
assert(attr.matches('[name^=a]') === true); // AttributesToken 的属性选择器对应维基文本中的属性
assert(attr.matches('[name$=c]') === true);
assert(attr.matches('[name*=b]') === true);
assert(attr.matches('[name!=x]') === true);
assert(attr.matches('[name=ab-c]') === true);
assert(attr.matches('[name|=ab]') === true);
assert(attr.matches('[class~=class1]') === true);
```

**组合器**<a id="selector.combinator"></a>
- 类比 CSS 组合器。

```js
var root = Parser.parse('<gallery>a.jpg\nb.png\nc.gif|link=category:d</gallery>'),
    param = root.querySelector('image-parameter');
assert(param.matches(':root gallery-image:first-child ~ [link=Category:D] > #link') === true);
```

**伪选择器**<a id="selector.pseudo"></a>  
- 类比 CSS 和 jQuery 伪选择器。

```js
var root = Parser.parse('=text=\n<poem lang="zh">\n<!---->\n</poem>\n[[file:image|link=#hash]]'),
    [header, poem, file] = root.children,
    poemInner = poem.lastChild,
    comment = poemInner.firstElementChild;
assert(root.matches(':root') === true);
assert(root.matches(':is(root)') === true);
assert(header.matches(':not(root)') === true);
assert(poem.matches(':nth-child(2)') === true);
assert(header.matches(':nth-last-of-type(1)') === true);
assert(poemInner.matches(':last-child') === true);
assert(poem.matches(':first-of-type') === true);
assert(comment.matches(':only-child') === true);
assert(header.matches(':only-of-type') === true);
assert(header.matches(':contains("ex")') === true);
assert(root.matches(':has(comment)') === true);
assert(poem.matches(':parent') === true);
assert(comment.matches(':empty') === true); // childNodes仅包含空字符串也视为':empty'
assert(comment.matches(':hidden') === true);
assert(poem.matches(':visible') === true);
assert(header.matches(':header') === true);
assert(comment.matches(':lang(zh)') === true);
assert(poemInner.matches(':only-whitespace') === true) // 忽略所有不可见节点
assert(file.matches(':any-link') === true);
assert(file.matches(':local-link') === true);
```