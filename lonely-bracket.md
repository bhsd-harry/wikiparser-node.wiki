# lonely-bracket

⚠️ By default, this rule reports plain-text square brackets or curly braces as warnings.

## Examples

Examples of **correct** code for `{ "lonely-bracket": 2 }`:

```wikitext
[Foo]
```

```wikitext
[http://example.com [F&#93;oo]
```

```wikitext
[http://example.com [F<nowiki>]</nowiki>oo]
```

## Options

### converter

This option can be configured to specify the severity of `-{` or `}-` if language conversion is enabled.

Examples of **incorrect** code for `{ "lonely-bracket": [ 0, { "converter": 2 } ] }`:

```wikitext
-{
```

```wikitext
}-
```

Examples of **correct** code for `{ "lonely-bracket": [ 2, { "converter": 0 } ] }`:

```wikitext
-{
```

```wikitext
}-
```

### double

This option can be configured to specify the severity of double square brackets or curly braces.

Examples of **incorrect** code for `{ "lonely-bracket": [ 0, { "double": 2 } ] }`:

```wikitext
[[
```

```wikitext
]]
```

```wikitext
{{
```

```wikitext
}}
```

```wikitext
{{{Foo}}
```

```wikitext
{{Foo}}}
```

Examples of **correct** code for `{ "lonely-bracket": [ 2, { "double": 0 } ] }`:

```wikitext
[[
```

```wikitext
]]
```

```wikitext
{{
```

```wikitext
}}
```

```wikitext
{{{Foo}}
```

```wikitext
{{Foo}}}
```

### extLink

❌ By default, this rule reports plain-text `[` or `]` that may be part of a broken external link syntax as errors. This can be configured by providing a `extLink` option with a severity value.

Examples of **incorrect** code for `{ "lonely-bracket": [ 0, { "extLink": 2 } ] }`:

```wikitext
[http://example.com Foo
```

```wikitext
http://example.com Foo]
```

```wikitext
[Foo https://example.com]
```

Examples of **correct** code for `{ "lonely-bracket": [ 2, { "extLink": 0 } ] }`:

```wikitext
[http://example.com Foo
```

```wikitext
http://example.com Foo]
```

```wikitext
[Foo https://example.com]
```

### single

This option can be configured to specify the severity of single square brackets or curly braces.

Examples of **incorrect** code for `{ "lonely-bracket": [ 0, { "single": 2 } ] }`:

```wikitext
[
```

```wikitext
]
```

```wikitext
{
```

```wikitext
}
```

Examples of **correct** code for `{ "lonely-bracket": [ 2, { "single": 0 } ] }`:

```wikitext
[
```

```wikitext
]
```

```wikitext
{
```

```wikitext
}
```
