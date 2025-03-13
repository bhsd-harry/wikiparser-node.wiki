- [Interfaces](#interfaces)
	- [Config ✅](#config)
	- [LintError ✅](#linterror)
	- [LintError.Fix ✅](#linterrorfix)
	- [AST](#ast)

# Other Languages

- [简体中文](./types)

# Interfaces

## Config

<details>
	<summary>✅ Expand</summary>

Parse configuration.

**property**: `ext` extension tags  
**type**: `string[]`  

**property**: `html` HTML tags  
**type**: `[string[], string[], string[]]`  

**property**: `namespaces` namespaces  
**type**: `Record<string, string>`  

**property**: `nsid` namespace IDs  
**type**: `Record<string, number>`  

**property**: `functionHook` parser functions  
**type**: `string[]`  

**property**: `variable` variables  
**type**: `string[]`  

**property**: `parserFunction` variables or parser functions  
**type**: `[Record<string, string>, Record<string, string>, string[], string[]]`  

**property**: `doubleUnderscore` behavior switches  
**type**: `[string[], string[], Record<string, string>?, Record<string, string>?]`  

**property**: `protocol` external link protocol  
**type**: `string`  

**property**: `img` image parameters  
**type**: `Record<string, string>`  

**property**: `redirection` magic words for redirection  
**type**: `string[]`  

**property**: `variants` language variants  
**type**: `string[]`  

**property**: `interwiki` interwiki prefixes  
**type**: `string[]`  

**property**: `conversionTable` unidirectional conversion table, optional  
**type**: `[string, string][]`  

**property**: `redirects` redirects, optional  
**type**: `[string, string][]`  

**property**: `articlePath` [`$wgArticlePath`](https://www.mediawiki.org/wiki/Manual:$wgArticlePath), optional  
**type**: `string`  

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

## AST

<details>
	<summary>Expand</summary>

AST in JSON format.

**property**: `range` start and end indices  
**type**: `[number, number]`  

**property**: `type` token type  
**type**: `string | undefined`  

**property**: `name` token name  
**type**: `string | undefined`  

**property**: `childNodes` array of child nodes  
**type**: `AST[] | undefined`  

**property**: `data` data of text node  
**type**: `string | undefined`  

</details>
