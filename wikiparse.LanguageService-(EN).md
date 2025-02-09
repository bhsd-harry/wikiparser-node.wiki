- [Introduction](#introduction)
- [Methods](#methods)
	- [provideDocumentColors](#providedocumentcolors)
	- [provideColorPresentations](#providecolorpresentations)

# Other Languages

- [简体中文](./LanguageService)

# Introduction

This is a global constructor added by the browser [extension](./Browser-%28EN%29#lsp), which can be used as a language server for online editors such as [Monaco](https://microsoft.github.io/monaco-editor/) ([demo](https://bhsd-harry.github.io/monaco-wiki/#Wikitext)).

This class inherits all the properties and methods of the [LanguageService](./LanguageService-%28EN%29) class which are available in the 🌐 browser. Only the methods of which the types of parameters or return values have changed are listed below.

# Methods

## provideDocumentColors

**param**: `string` The wikitext content.  
**returns**: [`Promise<ColorInformation[]>`](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#colorInformation)  
List all color references found in the document. Only hex and rgb(a) colors are supported.

## provideColorPresentations

**param**: [`ColorPresentationParams`](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#colorPresentationParams)  
**returns**: [`Promise<ColorPresentation[]>`](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#colorPresentation)  
Obtain a list of presentations for a color value at a given location.
