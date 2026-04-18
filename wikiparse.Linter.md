- [简介](#简介)
- [Properties](#properties)
	- [include](#include)
- [Methods](#methods)
	- [queue](#queue)
	- [codemirror](#codemirror)
	- [monaco](#monaco)

# Other Languages

- [English](./wikiparse.Linter-%28EN%29)

# 简介

这是浏览器端的[插件](./Browser#lint)添加的全局构造器，可以用于报告潜在的语法错误，并用于 [CodeMirror](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) 和 [Monaco](https://www.npmjs.com/package/monaco-wiki) 等网页编辑器（[示例](https://bhsd-harry.github.io/wikiparser-node/#linter)）。

# Properties

## include

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否嵌入，默认为 `false`。

</details>

# Methods

## queue

<details>
	<summary>展开</summary>

**param**: `string` 待分析的维基文本  
**returns**: [`Promise<LintError[]>`](./types#linterror)  
报告潜在的语法错误。默认使用英文，如需使用其他预设的语言（简体中文或繁体中文）请参考 [`wikiparse.setI18N`](./wikiparse#seti18n) 方法。

```js
// queue (browser)
(async () => {
	assert.deepStrictEqual(
		await new wikiparse.Linter().queue("{{{a}}}"),
		[
			{
				rule: "no-arg",
				message: "unexpected template argument",
				severity: "warning",
				startIndex: 0,
				startLine: 0,
				startCol: 0,
				endIndex: 7,
				endLine: 0,
				endCol: 7,
			},
		],
	);
	assert.deepStrictEqual(
		await new wikiparse.Linter(true).queue("{{{a}}}"),
		[],
	);
})();
```

</details>

## codemirror

<details>
	<summary>展开</summary>

**param**: `string` 待分析的维基文本  
**returns**: [`Promise<Diagnostic[]>`](https://codemirror.net/docs/ref/#lint.Diagnostic)  
类似 [queue](#queue) 方法，但已将结果转换为 CodeMirror 需要的格式。

```js
// codemirror (browser)
(async () => {
	const errors = await new wikiparse.Linter().codemirror("http://a]"),
		[{actions: [{apply}]}] = errors;
	assert.deepStrictEqual(
		errors,
		[
			{
				source: "WikiLint",
				rule: "lonely-bracket",
				message: 'lonely "]" (lonely-bracket)',
				severity: "error",
				from: 8,
				to: 9,
				actions: [
					{
						name: "Suggestion: opening bracket",
						apply,
					},
				],
			},
		],
	);
	assert.equal(typeof apply, "function");
})();
```

</details>

## monaco

<details>
	<summary>展开</summary>

*加入的版本：1.7.1*

**param**: `string` 待分析的维基文本  
**returns**: [`Promise<editor.IMarkerData[]>`](https://microsoft.github.io/monaco-editor/docs.html#interfaces/editor.IMarkerData.html)  
类似 [queue](#queue) 方法，但已将结果转换为 Monaco 需要的格式。

```js
// monaco (browser)
(async () => {
	assert.deepStrictEqual(
		await new wikiparse.Linter().monaco("http://a]"),
		[
			{
				source: "WikiLint",
				code: "lonely-bracket",
				message: 'lonely "]"',
				severity: 8,
				startLineNumber: 1,
				startColumn: 9,
				endLineNumber: 1,
				endColumn: 10,
			},
		],
	);
})();
```

</details>
