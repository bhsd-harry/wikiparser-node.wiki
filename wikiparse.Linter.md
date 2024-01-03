- [简介](#简介)
- [Properties](#properties)
	- [include](#include)
- [Methods](#methods)
	- [queue](#queue)
	- [codemirror](#codemirror)

# Other Languages

- [English](./wikiparse.Linter-%28EN%29)

# 简介

这是浏览器端的[插件](./Browser#lint)添加的全局构造器，可以用于报告潜在的语法错误，并用于 [CodeMirror](https://codemirror.net) 等网页编辑器（[示例](https://bhsd-harry.github.io/wikiparser-node/index.html#linter)）。

# Properties

## include

**type**: `boolean`  
是否嵌入，默认为 `false`。

# Methods

## queue

**param**: `string` 待分析的维基文本  
**returns**: [`Promise<LintError[]>`](./types#linterror)  
报告潜在的语法错误。默认使用英文，如需使用其他预设的语言（简体中文或繁体中文）请参考 [`wikiparse.setI18N`](./wikiparse#seti18n) 方法。

## codemirror

**param**: `string` 待分析的维基文本  
**returns**: [`Promise<Diagnostic[]>`](https://codemirror.net/docs/ref/#lint.Diagnostic)  
类似 [queue](#queue) 方法，但已将结果转换为 CodeMirror 需要的格式。
