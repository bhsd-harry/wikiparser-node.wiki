# pipe-like

⚠️ By default, this rule reports plain-text `|` in table cells and link texts as warnings.

## Options

### double

❌ By default, this rule reports plain-text `||` in table cells as errors. This can be configured by providing a `double` option with a severity value.

Examples of **incorrect** code for `{ "pipe-like": [ 0, { "double": 2 } ] }`:

```wikitext
{|
|
Foo || Bar
|}
```

Examples of **correct** code for `{ "pipe-like": [ 2, { "double": 0 } ] }`:

```wikitext
{|
|
Foo || Bar
|}
```

### link

This option can be configured to specify the severity of plain-text `|` in link texts.

Examples of **incorrect** code for `{ "pipe-like": [ 0, { "link": 2 } ] }`:

```wikitext
[[Foo|Bar|Baz]]
```

```wikitext
[[Category:Foo|Bar|Baz]]
```

Examples of **correct** code for `{ "pipe-like": [ 2, { "link": 0 } ] }`:

```wikitext
[[Foo|Bar|Baz]]
```

```wikitext
[[Category:Foo|Bar|Baz]]
```

### td

This option can be configured to specify the severity of plain-text `|` in table cells.

Examples of **incorrect** code for `{ "pipe-like": [ 0, { "td": 2 } ] }`:

```wikitext
{|
|| Foo | Bar
|}
```

Examples of **correct** code for `{ "pipe-like": [ 2, { "td": 0 } ] }`:

```wikitext
{|
|| Foo | Bar
|}
```
