# Other Languages

- [English](./Extensions-%28EN%29)

# 简介

WikiParser-Node 将扩展标签的内容统一解析为 `ext-inner` 节点，但不同扩展标签的 `ext-inner` 节点结构各不相同，下表整理了不同扩展标签对应的 `ext-inner` 节点。尚未支持的扩展标签统一解析为 [NowikiToken](./NowikiToken)。

|节点|扩展标签|子节点type|
|:-:|-|:-:|
|[Token](./Token)|`<combooption>`<br>`<indicator>`<br>`<langconvert>`<br>`<option>`<br>`<phonos>`<br>`<poem>`<br>`<poll>`<br>`<ref>`<br>`<seo>`<br>`<tab>`<br>`<tabs>`| |
|[CommentedToken](./CommentedToken)|`<hiero>`| |
|[GalleryToken](./GalleryToken)|`<gallery>`|[gallery-image](./GalleryImageToken)|
|[ImagemapToken](./ImagemapToken)|`<imagemap>`|[imagemap-image](./GalleryImageToken)<br>[imagemap-link](./ImagemapLinkToken)|
|[InputboxToken](./InputboxToken)|`<inputbox>`|[param-line](./ParamLineToken)|
|[NestedToken](./NestedToken)|`<choose>`<br>`<combobox>`<br>`<references>`| |
|[NowikiToken](./NowikiToken)|所有未支持的扩展标签| |
|[ParamTagToken](./ParamTagToken)|`<dynamicpagelist>`|[param-line](./ParamLineToken)|
|[PreToken](./PreToken)|`<pre>`| |
|[TranslateToken](./TranslateToken)|`<translate>`|[translate-attr](./SyntaxToken)<br>[translate-inner](./Token)|
|[TvarToken](./TvarToken)|`<tvar>`|[tvar-name](./SyntaxToken)|
