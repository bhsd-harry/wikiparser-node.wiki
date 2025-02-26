- [简介](#简介)
- [Methods](#methods)
	- [provideDocumentColors](#providedocumentcolors)
	- [provideColorPresentations](#providecolorpresentations)

# Other Languages

- [English](./wikiparse.LanguageService-%28EN%29)

# 简介

这是浏览器端的[插件](./Browser#lsp)添加的全局构造器，可以用作语言服务器，并用于 [Monaco](https://microsoft.github.io/monaco-editor/) 等网页编辑器（[示例](https://bhsd-harry.github.io/monaco-wiki/#Wikitext)）。

这个类继承了 [LanguageService](./LanguageService) 类的全部 🌐 浏览器端可用的属性和方法。这里仅列出参数或返回值的类型有所改变的方法。

# Methods

## provideDocumentColors

<details>
	<summary>展开</summary>

**param**: `string` 维基文本内容。  
**returns**: [`Promise<ColorInformation[]>`](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#colorInformation)  
列出文档中找到的所有颜色。仅支持十六进制和 rgb(a) 颜色。

```js
// provideDocumentColors (browser)
(async () => {
	const lsp = new wikiparse.LanguageService(),
		wikitext = `
<p style="color: rgba(255, 0, 0, .7)">
<poem style="color: #00ff00ff"/>
{{#tag:font|color=#f000}}
{{color|rgb(0 0 255 / 50%)}}
`;
	assert.deepStrictEqual(
		await lsp.provideDocumentColors(wikitext),
		[
			{
				range: {
					start: {line: 1, character: 17},
					end: {line: 1, character: 36},
				},
				color: {red: 1, green: 0, blue: 0, alpha: 0.7},
			},
			{
				range: {
					start: {line: 2, character: 20},
					end: {line: 2, character: 29},
				},
				color: {red: 0, green: 1, blue: 0, alpha: 1},
			},
			{
				range: {
					start: {line: 3, character: 18},
					end: {line: 3, character: 23},
				},
				color: {red: 1, green: 0, blue: 0, alpha: 0},
			},
			{
				range: {
					start: {line: 4, character: 8},
					end: {line: 4, character: 26},
				},
				color: {red: 0, green: 0, blue: 1, alpha: 0.5},
			},
		].reverse(),
	);
})();
```

</details>

## provideColorPresentations

<details>
	<summary>展开</summary>

**param**: [`ColorPresentationParams`](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#colorPresentationParams)  
**returns**: [`Promise<ColorPresentation[]>`](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#colorPresentation)  
获取给定位置的颜色值。

```js
// provideColorPresentations (browser)
(async () => {
	const lsp = new wikiparse.LanguageService({}),
		range = {
			start: {line: 0, character: 0},
			end: {line: 0, character: 1},
		};
	assert.deepStrictEqual(
		await lsp.provideColorPresentations({
			color: {red: 1, green: 0, blue: 0, alpha: 0.5},
			range,
		}),
		[
			{
				label: '#ff000080',
				textEdit: {range, newText: '#ff000080'},
			},
		],
	);
	assert.deepStrictEqual(
		await lsp.provideColorPresentations({
			color: {red: 0, green: 0.9, blue: 0, alpha: 1},
			range,
		}),
		[
			{
				label: '#00e600',
				textEdit: {range, newText: '#00e600'},
			},
		],
	);
})();
```

</details>
