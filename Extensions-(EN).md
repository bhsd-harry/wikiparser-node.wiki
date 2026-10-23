# Other Languages

- [简体中文](./Extensions)

# Introduction

WikiParser-Node always parses the content of extension tags into `ext-inner` nodes, but the structure of `ext-inner` nodes varies for different extension tags. The following table summarizes the `ext-inner` nodes corresponding to different extension tags. Unsupported extension tags are uniformly parsed as [NowikiToken](./NowikiToken-%28EN%29).

|Node|Extension Tag|Child Type|
|:-:|-|:-:|
|[Token](./Token-%28EN%29)|`<combooption>`<br>`<indicator>`<br>`<langconvert>`<br>`<option>`<br>`<phonos>`<br>`<poem>`<br>`<ref>`<br>`<tab>`<br>`<tabs>`||
|[CategorytreeToken](./CategorytreeToken)|`<categorytree>`||
|[CharinsertToken](./CharinsertToken-%28EN%29)|`<charinsert>`|[charinsert-line](./CharinsertLineToken-%28EN%29)|
|[CommentedToken](./CommentedToken-%28EN%29)|`<hiero>`||
|[FuncTagToken](./FuncTagToken-%28EN%29)|`<seo>`|[param-line](./ParamLineToken-%28EN%29)|
|[GalleryToken](./GalleryToken-%28EN%29)|`<gallery>`|[gallery-image](./GalleryImageToken-%28EN%29)|
|[ImagemapToken](./ImagemapToken-%28EN%29)|`<imagemap>`|[imagemap-image](./GalleryImageToken-%28EN%29)<br>[imagemap-link](./ImagemapLinkToken-%28EN%29)|
|[MultiLineToken](./MultiLineToken-%28EN%29)|`<poll>`||
|[NestedToken](./NestedToken-%28EN%29)|`<choose>`<br>`<combobox>`<br>`<references>`||
|[NowikiToken](./NowikiToken-%28EN%29)|All unsupported extension tags||
|[ParamTagToken](./ParamTagToken-%28EN%29)|`<dynamicpagelist>`<br>`<inputbox>`|[param-line](./ParamLineToken-%28EN%29)|
|[PreToken](./PreToken-%28EN%29)|`<pre>`||
|[TranslateToken](./TranslateToken-%28EN%29)|`<translate>`|[translate-attr](./SyntaxToken-%28EN%29)<br>[translate-inner](./Token-%28EN%29)|
|[TvarToken](./TvarToken-%28EN%29)|`<tvar>`|[tvar-name](./SyntaxToken-%28EN%29)|

# Support

The following table summarizes the support status of various extension tags.
<!-- markdownlint-disable table-column-style -->
|Extension Tag		|Parse	|Lint	|Convert to HTML|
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
