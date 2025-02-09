- [简介](#简介)
- [Methods](#methods)
	- [provideDocumentColors](#providedocumentcolors)
	- [provideColorPresentations](#providecolorpresentations)

# Other Languages

- [简体中文](./LanguageService)

# 简介

这是浏览器端的[插件](./Browser#lsp)添加的全局构造器，可以用作语言服务器，并用于 [Monaco](https://microsoft.github.io/monaco-editor/) 等网页编辑器（[示例](https://bhsd-harry.github.io/monaco-wiki/#Wikitext)）。

这个类继承了 [LanguageService](./LanguageService) 类的全部 🌐 浏览器端可用的属性和方法。这里仅列出参数或返回值的类型有所改变的方法。

# Methods

## provideDocumentColors

**param**: `string` 维基文本内容。  
**returns**: [`Promise<ColorInformation[]>`](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#colorInformation)  
列出文档中找到的所有颜色。仅支持十六进制和 rgb(a) 颜色。

## provideColorPresentations

**param**: [`ColorPresentationParams`](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#colorPresentationParams)  
**returns**: [`Promise<ColorPresentation[]>`](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#colorPresentation)  
获取给定位置的颜色值。
