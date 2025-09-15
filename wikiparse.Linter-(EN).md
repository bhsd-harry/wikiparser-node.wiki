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

This is a global constructor added by the browser [extension](./Browser-%28EN%29#lint), which can be used to report potential grammar errors and for online editors such as [CodeMirror](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) and [Monaco](https://www.npmjs.com/package/monaco-wiki) ([demo](https://bhsd-harry.github.io/wikiparser-node/#linter)).

# Properties

## include

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether to be transcluded, default to `false`.

</details>

# Methods

## queue

<details>
	<summary>Expand</summary>

**param**: `string` Wikitext to be analyzed  
**returns**: [`Promise<LintError[]>`](./types-%28EN%29#linterror)  
Report potential grammar errors. The default language is English. To use other preset languages (Simplified Chinese or Traditional Chinese), please refer to [`wikiparse.setI18N`](./wikiparse-%28EN%29#seti18n) method.

```js
// queue (browser)
(async () => {
	assert.deepStrictEqual(
		await new wikiparse.Linter().queue('{{{a}}}'),
		[
			{
				rule: 'no-arg',
				message: 'unexpected template argument',
				severity: 'warning',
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
		await new wikiparse.Linter(true).queue('{{{a}}}'),
		[],
	);
})();
```

</details>

## codemirror

<details>
	<summary>Expand</summary>

**param**: `string` Wikitext to be analyzed  
**returns**: [`Promise<Diagnostic[]>`](https://codemirror.net/docs/ref/#lint.Diagnostic)  
Similar to [queue](#queue) method, but the result has been converted to the format required by CodeMirror.

```js
// codemirror (browser)
(async () => {
	const errors = await new wikiparse.Linter().codemirror('http://a]'),
		[{actions: [{apply}]}] = errors;
	assert.deepStrictEqual(
		errors,
		[
			{
				source: 'WikiLint',
				rule: 'lonely-bracket',
				message: 'lonely "]" (lonely-bracket)',
				severity: 'error',
				from: 8,
				to: 9,
				actions: [
					{
						name: 'Suggestion: opening bracket',
						apply,
					},
				],
			},
		],
	);
	assert.equal(typeof apply, 'function');
})();
```

</details>

## monaco

<details>
	<summary>Expand</summary>

*version added: 1.7.1*

**param**: `string` Wikitext to be analyzed  
**returns**: [`Promise<editor.IMarkerData[]>`](https://microsoft.github.io/monaco-editor/docs.html#interfaces/editor.IMarkerData.html)  
Similar to [queue](#queue) method, but the result has been converted to the format required by Monaco.

```js
// monaco (browser)
(async () => {
	assert.deepStrictEqual(
		await new wikiparse.Linter().monaco('http://a]'),
		[
			{
				source: 'WikiLint',
				code: 'lonely-bracket',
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
