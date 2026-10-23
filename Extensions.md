# Other Languages

- [English](./Extensions-%28EN%29)

# 简介

WikiParser-Node 将扩展标签的内容统一解析为 `ext-inner` 节点，但不同扩展标签的 `ext-inner` 节点结构各不相同，下表整理了不同扩展标签对应的 `ext-inner` 节点。尚未支持的扩展标签统一解析为 [NowikiToken](./NowikiToken)。

|节点|扩展标签|子节点 type|
|:-:|-|:-:|
|[Token](./Token)|`<combooption>`<br>`<indicator>`<br>`<langconvert>`<br>`<option>`<br>`<phonos>`<br>`<poem>`<br>`<ref>`<br>`<tab>`<br>`<tabs>`||
|[CategorytreeToken](./CategorytreeToken)|`<categorytree>`||
|[CharinsertToken](./CharinsertToken)|`<charinsert>`|[charinsert-line](./CharinsertLineToken)|
|[CommentedToken](./CommentedToken)|`<hiero>`||
|[FuncTagToken](./FuncTagToken)|`<seo>`|[param-line](./ParamLineToken)|
|[GalleryToken](./GalleryToken)|`<gallery>`|[gallery-image](./GalleryImageToken)|
|[ImagemapToken](./ImagemapToken)|`<imagemap>`|[imagemap-image](./GalleryImageToken)<br>[imagemap-link](./ImagemapLinkToken)|
|[MultiLineToken](./MultiLineToken)|`<poll>`||
|[NestedToken](./NestedToken)|`<choose>`<br>`<combobox>`<br>`<references>`||
|[NowikiToken](./NowikiToken)|所有未支持的扩展标签||
|[ParamTagToken](./ParamTagToken)|`<dynamicpagelist>`<br>`<inputbox>`<br>`<seo>`|[param-line](./ParamLineToken)|
|[PreToken](./PreToken)|`<pre>`||
|[TranslateToken](./TranslateToken)|`<translate>`|[translate-attr](./SyntaxToken)<br>[translate-inner](./Token)|
|[TvarToken](./TvarToken)|`<tvar>`|[tvar-name](./SyntaxToken)|

# 支持情况

下表整理了各扩展标签的支持情况。
<!-- markdownlint-disable table-column-style -->
|扩展标签			|解析	|语法检查	|生成 HTML		|
|:-:				|:-:	|:-:	|:-:			|
|`<categorytree>`	|✓		|✓		|✕				|
|`<ce>`				|✕		|✓		|✓				|
|`<charinsert>`		|✓		|✓		|✓				|
|`<chem>`			|✕		|✓		|✓				|
|`<choose>`			|✓		|✓		|✕				|
|`<combobox>`		|✓		|✓		|✕				|
|`<combooption>`	|✓		|		|✕				|
|`<dynamicpagelist>`|✓		|✓		|✕				|
|`<gallery>`		|✓		|✓		|✓				|
|`<hiero>`			|✓		|✕		|✕				|
|`<imagemap>`		|✓		|✓		|✕				|
|`<indicator>`		|✓		|✓		|✓				|
|`<inputbox>`		|✓		|✓		|✕				|
|`<langconvert>`	|✓		|		|✓				|
|`<languages>`		|		|✓		|				|
|`<mapframe>`		|✕		|✓		|✕				|
|`<maplink>`		|✕		|✓		|✕				|
|`<math>`			|✕		|✓		|✓				|
|`<nowiki>`			|		|		|✓				|
|`<phonos>`			|✓		|✓		|✕				|
|`<poem>`			|✓		|		|✓				|
|`<poll>`			|✓		|		|✕				|
|`<pre>`			|✓		|		|✓				|
|`<quiz>`			|✕		|✕		|✕				|
|`<ref>`			|✓		|		|✓				|
|`<references>`		|✓		|✓		|✓				|
|`<rss>`			|		|✓		|✕				|
|`<score>`			|✕		|✓		|✕				|
|`<section>`		|		|✓		|				|
|`<seo>`			|✓		|✓		|✕				|
|`<source>`			|✕		|		|✓				|
|`<syntaxhighlight>`|✕		|		|✓				|
|`<tab>`			|✓		|		|✕				|
|`<tabs>`			|✓		|		|✕				|
|`<templatedata>`	|✕		|✓		|✓				|
|`<templatestyles>`	|		|✓		|✕				|
|`<timeline>`		|✕		|✕		|✕				|
|`<translate>`		|✓		|		|✓				|
|`<tvar>`			|✓		|		|✓				|
