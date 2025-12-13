# Other Languages

- [English](./Tokens-%28EN%29)

# 简介

WikiParser-Node 解析生成的语法树的每个非[纯文本节点](./AstText)均为一个 [Token](./Token) 对象。下表整理了所有不同 [`type`](./Token#type) 属性的核心节点。其他扩展节点请参阅对应[文档](./Extensions)。

|type|说明|
|:-:|-|
|[root](./Token)|根节点|
|[redirect](./RedirectToken)|重定向|
|[redirect-target](./RedirectTargetToken)|重定向目标|
|[onlyinclude](./OnlyincludeToken)|`<onlyinclude>`|
|[noinclude](./NoincludeToken)|`<noinclude>`|
|[include](./IncludeToken)|`<includeonly>`|
|[comment](./CommentToken)|HTML 注释|
|[ext](./ExtToken)|扩展标签|
|[ext-attrs<br>html-attrs<br>table-attrs](./AttributesToken)|扩展标签、HTML 标签或表格的属性|
|[ext-attr<br>html-attr<br>table-attr](./AttributeToken)|单项扩展标签、HTML 标签或表格的属性|
|[attr-key<br>attr-value](./AtomToken)|属性键、值|
|[ext-inner](./Extensions)|扩展标签内部，由具体的扩展标签决定|
|[arg](./ArgToken)|`{{{}}}`包裹的参数|
|[arg-name](./AtomToken)|参数名|
|[arg-default](./Token)|参数预设值|
|[magic-word<br>template](./TranscludeToken)|魔术字或模板|
|[magic-word-name](./SyntaxToken)|魔术字名|
|[template-name<br>invoke-module<br>invoke-function](./AtomToken)|模板名、Lua 模块名或Lua 函数名|
|[parameter](./ParameterToken)|模板参数|
|[parameter-key<br>parameter-value](./Token)|模板参数名和值|
|[heading](./HeadingToken)|章节标题|
|[heading-title](./Token)|章节标题文本|
|[html](./HtmlToken)|HTML 标签|
|[table](./TableToken)|表格|
|[tr](./TrToken)|表格行|
|[td](./TdToken)|表格单元格|
|[td-inner](./Token)|表格单元格内的文本|
|[double-underscore](./DoubleUnderscoreToken)|状态开关|
|[hr](./HrToken)|水平线|
|[redirect-target<br>link](./LinkToken)|内链|
|[link-target](./AtomToken)|内链目标|
|[link-text<br>ext-link-text](./Token)|链接显示文本|
|[category](./CategoryToken)|分类|
|[file](./FileToken)|文件内链|
|[image-parameter](./ImageParameterToken)|图片内链参数|
|[quote](./QuoteToken)|单引号（斜体和粗体）|
|[ext-link](./ExtLinkToken)|外链|
|[ext-link-url<br>free-ext-link<br>magic-link](./MagicLinkToken)|外链网址或自由外链|
|[list](./ListToken)|位于行首的各类列表|
|[dd](./DdToken)|不在行首的`:`缩进|
|[converter](./ConverterToken)|转换语法|
|[converter-flags](./ConverterFlagsToken)|转换旗标集|
|[converter-flag](./AtomToken)|单个转换旗标|
|[converter-rule](./ConverterRuleToken)|单条转换规则|
|[converter-rule-noconvert<br>converter-rule-to<br>converter-rule-from](./Token)|单条转换规则的各组成部分|
|[converter-rule-variant](./AtomToken)|转换规则的语言变体|
