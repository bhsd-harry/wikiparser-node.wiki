- [Interfaces](#interfaces)
	- [AST](#ast)
	- [ExtendedAST 🌐](#extendedast)
	- [Config ✅](#config)
	- [Frame](#frame)
	- [LintConfig ✅](#lintconfig)
	- [LintError ✅](#linterror)
	- [LintError.Fix ✅](#linterrorfix)

# Other Languages

- [简体中文](./types)

# Interfaces

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

## AST

<details>
	<summary>Expand</summary>

AST in JSON format.

**property**: `range` start and end indices  
**type**: `[number, number]`  

**property**: `type` token type, unavailable for text nodes  
**type**: `string | undefined`  

**property**: `name` token name if available  
**type**: `string | undefined`  

**property**: `childNodes` array of child nodes, unavailable for text nodes  
**type**: `this[] | undefined`  

**property**: `data` data of text nodes  
**type**: `string | undefined`  

</details>

## ExtendedAST

<details>
	<summary>🌐 展开</summary>

Navigable AST. Inherits all properties from [AST](#ast).

**property**: `parentNode` parent node  
**type**: `this | undefined`  

**property**: `nextSibling` next sibling node  
**type**: `this | undefined`  

**property**: `previousSibling` previous sibling node  
**type**: `this | undefined`  

**property**: `firstChild` first child node  
**type**: `this | undefined`  

**property**: `lastChild` last child node  
**type**: `this | undefined`  

**property**: `length` number of child nodes or length of text for text nodes  
**type**: `number`  

**method**: `getRootNode` get the root node  
**returns**: `this`  

**method**: `is` check if the node is of a certain type  
**param**: `string` node type  
**returns**: `boolean`  

**method**: `closest` search for the closest ancestor node that matches a selector  
**param**: `string` selector  
**returns**: `this | undefined`  

**method**: `querySelector` search for the first descendant node that matches a selector  
**param**: `string` selector  
**returns**: `this | undefined`  

**method**: `querySelectorAll` search for all descendant nodes that match a selector  
**param**: `string` selector  
**returns**: `this[]`  

</details>

## Config

<details>
	<summary>✅ Expand</summary>

Parser configuration.

**property**: `ext` extension tags  
**type**: `string[]`  

**property**: `html` HTML tags  
**type**: `[string[], string[], string[]]`  

**property**: `namespaces` namespaces  
**type**: `Record<string, string>`  

**property**: `nsid` namespace IDs  
**type**: `Record<string, number>`  

**property**: `variable` variables  
**type**: `string[]`  

**property**: `functionHook` parser functions  
**type**: `string[]`  

**property**: `parserFunction` variables or parser functions  
**type**: `[Record<string, string>, Record<string, string>, string[], string[]]`  

**property**: `doubleUnderscore` behavior switches  
**type**: `[string[], string[], Record<string, string>?, Record<string, string>?]`  

**property**: `protocol` external link protocol  
**type**: `string`  

**property**: `interwiki` interwiki prefixes  
**type**: `string[]`  

**property**: `img` image parameters  
**type**: `Record<string, string>`  

**property**: `redirection` magic words for redirection  
**type**: `string[]`  

**property**: `variants` language variants  
**type**: `string[]`  

**property**: `articlePath` [`$wgArticlePath`](https://www.mediawiki.org/wiki/Manual:$wgArticlePath), optional  
**type**: `string`  

**property**: `capitalLinks` [`$wgCapitalLinks`](https://www.mediawiki.org/wiki/Manual:$wgCapitalLinks), optional  
**type**: `boolean`  

**property**: `server` [`$wgServer`](https://www.mediawiki.org/wiki/Manual:$wgServer), optional  
**type**: `string`  

**property**: `conversionTable` unidirectional conversion table, optional  
**type**: `[string, string][]`  

**property**: `redirects` redirects, optional  
**type**: `[string, string][]`  

</details>

## Frame

<details>
	<summary>Expand</summary>

*version added: 1.22.0*

A basic JSON [frame object](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#frame-object) for the `#invoke` parser function.

**property**: `args` arguments passed to the frame  
**type**: `Record<string, string>`  

**property**: `parent` the parent frame, if any  
**type**: `Frame | undefined`  

**property**: `title` the title of the module  
**type**: `string`  

</details>

## LintConfig

<details>
	<summary>Expand</summary>

*version added: 1.25.1*

A JSON object for configuring the linter.

**property**: [`rules`](./Rules#rule-configuration) rule configuration  
**type**: `Record<LintError.Rule, unknown>`  

**property**: [`computeEditInfo`](./Rules#computeeditinfo) whether to compute quick fixes or suggestions for individual issues, default to `true`  
**type**: `boolean`  

**property**: [`fix`](./Rules#fix) whether to compute fix-all suggestions for the entire document, default to `true`  
**type**: `boolean`  

**property**: [`ignoreDisables`](./Rules#ignoredisables) whether to ignore [inline configuration](./Rules#inline-configuration) comments, default to `false`  
**type**: `boolean`  

</details>

## LintError

<details>
	<summary>✅ Expand</summary>

Grammar error.

**property**: `rule` rule name  
**type**: `LintError.Rule`  

**property**: `message` error type  
**type**: `string`  

**property**: `severity` error severity  
**type**: `'error' | 'warning'`  

**property**: `startIndex` start position  
**type**: `number`  

**property**: `endIndex` end position  
**type**: `number`  

**property**: `startLine` start line  
**type**: `number`  

**property**: `endLine` end line  
**type**: `number`  

**property**: `startCol` start column  
**type**: `number`  

**property**: `endCol` end column  
**type**: `number`  

**property**: `fix` auto-fix, optional  
**type**: [`LintError.Fix`](#linterrorfix)  

**property**: `suggestions` suggestions, optional  
**type**: [`LintError.Fix[]`](#linterrorfix)  

</details>

## LintError.Fix

<details>
	<summary>✅ Expand</summary>

Fix suggestion for grammar error.

**property**: `range` start and end positions  
**type**: `[number, number]`  

**property**: `text` replacement text  
**type**: `string`  

**property**: `desc` description  
**type**: `string`  

</details>
