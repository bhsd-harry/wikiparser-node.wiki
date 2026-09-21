❌ By default, this rule reports invalid JSON in `<templatedata>`, `<mapframe>` and `<maplink>` tags. This rule is superseded by the more advanced [vscode-json-languageservice](https://www.npmjs.com/package/vscode-json-languageservice) in [`LanguageService#provideDiagnostics`](./LanguageService-%28EN%29#provideDiagnostics).

# Examples

Examples of **incorrect** code for `{ "invalid-json": 2 }`:

```wikitext
<templatedata>a</templatedata>
```

```wikitext
<maplink>{"type": // "Feature"}</maplink>
```

Examples of **correct** code for `{ "invalid-json": 2 }`:

```wikitext
<templatedata></templatedata>
```

```wikitext
<maplink>{
	"type": //
	"Feature",
}</maplink>
```

# Options

## duplicate

⚠️ By default, this rule reports duplicate object keys as warnings. This can be configured by providing a `duplicate` option with a severity value.

Examples of **incorrect** code for `{ "invalid-json": [ 0, { "duplicate": 2 } ] }`:

```wikitext
<templatedata>{"a": 1, "a": 2}</templatedata>
```

```wikitext
<mapframe>{"a": 1, /* comment */ "a": 2,}</mapframe>
```

Examples of **correct** code for `{ "invalid-json": { "duplicate": 0 } }`:

```wikitext
<templatedata>{"a": 1, "a": 2}</templatedata>
```

```wikitext
<mapframe>{"a": 1, /* comment */ "a": 2,}</mapframe>
```
