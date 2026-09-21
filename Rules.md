- [Rules](#rules)
- [Configuration](#configuration)
	- [Rule configuration](#rule-configuration)
	- [computeEditInfo](#computeeditinfo)
	- [fix](#fix)
	- [ignoreDisables](#ignoredisables)
	- [configurationComment](#configurationcomment)
- [Inline configuration](#inline-configuration)

# Rules

|name|Description|
|:-:|-|
|[arg-in-ext](./arg-in-ext)|`{{{}}}` inside extension tags.|
|[blank-alt](./blank-alt)|Blank `alt` attributes in images.|
|[bold-header](./bold-header)|Bold apostrophes or HTML tags in headers.|
|[format-leakage](./format-leakage)|Format leakage can occur in the TOC when a formatting tag is not closed in the header.|
|[fostered-content](./fostered-content)|Fostered table content that will be moved outside the table.|
|[h1](./h1)|`<h1>` tags should not be used.|
|[illegal-attr](./illegal-attr)|Illegal attributes in extension/HTML tags.|
|[insecure-style](./insecure-style)|Insecure inline styles in HTML tags.|
|[invalid-css](./invalid-css)|Invalid inline styles. Require [vscode-css-languageservice](https://www.npmjs.com/package/vscode-css-languageservice) in the Node.js environment.|
|[invalid-gallery](./invalid-gallery)|Invalid files or image parameters, including those in `<gallery>` tags.|
|[invalid-imagemap](./invalid-imagemap)|Invalid images or links in `<imagemap>` tags.|
|[invalid-invoke](./invalid-invoke)|Invalid Scribunto module invocation.|
|[invalid-isbn](./invalid-isbn)|Invalid ISBN.|
|[invalid-json](./invalid-json)|Invalid JSON in `<templatedata>`, `<mapframe>` and `<maplink>` tags.|
|[invalid-math](./invalid-math)|Invalid syntax in `<math>`, `<chem>` and `<ce>` tags. Require [texvcjs](https://www.npmjs.com/package/mathoid-texvcjs) in the Node.js environment.|
|[invalid-ref](./invalid-ref)|Invalid `<ref>` tags.|
|[invalid-url](./invalid-url)|Invalid external URLs.|
|[lonely-apos](./lonely-apos)|Lonely apostrophes.|
|[lonely-bracket](./lonely-bracket)|Lonely square brackets or curly braces.|
|[lonely-http](./lonely-http)|Lonely `http://` or `https://` or `PMID` or `RFC` or `ISBN`.|
|[nested-link](./nested-link)|An internal link inside an external link.|
|[no-arg](./no-arg)|`{{{}}}` should only be used for transclusion.|
|[no-duplicate](./no-duplicate)|Duplicate attributes, categories, templates parameters, etc.|
|[no-ignored](./no-ignored)|Content ignored by the Wikitext parser.|
|[obsolete-attr](./obsolete-attr)|Obsolete attributes in HTML5.|
|[obsolete-tag](./obsolete-tag)|Obsolete HTML tags in HTML5.|
|[parsing-order](./parsing-order)|Unexpected behaviors due to the parsing order of Wikitext.|
|[pipe-like](./pipe-like)|Plain-text `\|` characters that look like Wikitext syntax.|
|[required-attr](./required-attr)|Missing required attributes in extension tags.|
|[syntax-like](./syntax-like)|Plain-text characters that look like Wikitext syntax.|
|[table-layout](./table-layout)|Inconsistent table layout in terms of row spans and column spans.|
|[tag-like](./tag-like)|Plain-text `<` that looks like HTML or extension tags.|
|[unbalanced-header](./unbalanced-header)|Unbalanced headers, such as starting with `==` but ending with `===`.|
|[unclosed-comment](./unclosed-comment)|Unclosed HTML comments.|
|[unclosed-quote](./unclosed-quote)|Unclosed quotes in tag attributes.|
|[unclosed-table](./unclosed-table)|Unclosed Wikitext table.|
|[unescaped](./unescaped)|Unescaped `=` in external URLs interferes with template parameter parsing.|
|[unknown-page](./unknown-page)|Templates in link targets.|
|[unmatched-tag](./unmatched-tag)|Unmatched HTML tags.|
|[unterminated-url](./unterminated-url)|External URLs containing pipes or full-width punctuation marks.|
|[url-encoding](./url-encoding)|URL encoding in internal links is unnecessary.|
|[var-anchor](./var-anchor)|Anchors that may change due to changes in other parts of the page.|
|[void-ext](./void-ext)|Void extension tags containing content.|

# Configuration

## Rule configuration

You can configure individual rules in the `rules` field of your linter configuration:

```json
{
	"rules": {
		"rule-name": 2
	}
}
```

For each rule, you can configure its severity using `0 | false | 'off'`, `1 | 'warning'`, or `2 | 'error'`:

- `0 | false | 'off'`: Disable the rule.
- `1 | 'warning'`: Warn when the rule is violated.
- `2 | 'error'`: Error when the rule is violated.

You can also add an additional object for fine-tuning the rule, such as `[2, {"key": "value"}]`. If the rule has default options, user-provided options will replace the default options entirely. Read the documentation of each rule for more details.

You can also use a single plain object for fine-tuning, such as `{"key": "value"}`, which will be merged with the default options of the rule. This is equivalent to `[defaultSeverity, {...defaultOptions, "key": "value"}]`, where `defaultSeverity` is the default severity level of the rule and `defaultOptions` are the default options of the rule.

## computeEditInfo

When this option is enabled, the linter will compute quick fixes or suggestions for individual issues. This may slow down the linting process. It is enabled by default, but you can disable it in your linter configuration:

```json
{
	"computeEditInfo": false
}
```

## fix

When this option is enabled, the linter will compute fix-all suggestions for the entire document (available as the [`output`](./AstElement-%28EN%29#lint) property). This may slow down the linting process. It is enabled by default, but you can disable it in your linter configuration:

```json
{
	"fix": false
}
```

## ignoreDisables

When this option is enabled, the linter will ignore [inline configuration](#inline-configuration) comments. It is disabled by default, but you can enable it in your linter configuration:

```json
{
	"ignoreDisables": true
}
```

## configurationComment

You can customize the inline configuration comment keywords. By default, they are `lint-disable`, `lint-enable`, `lint-disable-line`, and `lint-disable-next-line`. You can change the default prefix `lint` in your linter configuration:

```json
{
	"configurationComment": "wikilint"
}
```

# Inline configuration

You can disable specific rules or all rules for a specific range of lines using comments:

```html
<!-- lint-disable rule1, rule2 -->
Content that you want to ignore.
<!-- lint-enable rule1, rule2 -->

Line that you want to ignore.<!-- lint-disable-line rule1, rule2 -->

<!-- lint-disable-next-line rule1, rule2 -->
Line that you want to ignore.
```
