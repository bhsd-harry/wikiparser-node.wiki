- [Introduction](#introduction)
- [Properties](#properties)
	- [include](#include)
- [Methods](#methods)
	- [queue](#queue)
	- [codemirror](#codemirror)
	- [monaco](#monaco)

# Other Languages

- [简体中文](./wikiparse.Linter)

# Introduction

This is a global constructor added by the browser [extension](./Browser-%28EN%29#lint), which can be used to report potential grammar errors and for online editors such as [CodeMirror](https://codemirror.net) and [Monaco](https://microsoft.github.io/monaco-editor/) ([demo](https://bhsd-harry.github.io/wikiparser-node/#linter)).

# Properties

## include

**type**: `boolean`  
Whether to be transcluded, default to `false`.

# Methods

## queue

**param**: `string` Wikitext to be analyzed  
**returns**: [`Promise<LintError[]>`](./types-%28EN%29#linterror)  
Report potential grammar errors. The default language is English. To use other preset languages (Simplified Chinese or Traditional Chinese), please refer to [`wikiparse.setI18N`](./wikiparse-%28EN%29#seti18n) method.

## codemirror

**param**: `string` Wikitext to be analyzed  
**returns**: [`Promise<Diagnostic[]>`](https://codemirror.net/docs/ref/#lint.Diagnostic)  
Similar to [queue](#queue) method, but the result has been converted to the format required by CodeMirror.

## monaco

*version added: 1.7.1*

**param**: `string` Wikitext to be analyzed  
**returns**: [`Promise<editor.IMarkerData[]>`](https://microsoft.github.io/monaco-editor/docs.html#interfaces/editor.IMarkerData.html)  
Similar to [queue](#queue) method, but the result has been converted to the format required by Monaco.
