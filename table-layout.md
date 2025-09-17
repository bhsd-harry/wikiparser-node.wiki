# table-layout

⚠️ By default, this rule reports inconsistent table layout as warnings.

## Examples

Examples of **incorrect** code for `{ "table-layout": 2 }`:

```wikitext
{|
| Foo || Bar
|-
| Baz
|}
```

Examples of **correct** code for `{ "table-layout": 2 }`:

```wikitext
{|
| colspan="2" | Foo
|-
| Baz
|}
```
