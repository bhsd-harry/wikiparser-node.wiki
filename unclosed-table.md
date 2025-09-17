# unclosed-table

❌ By default, this rule reports unclosed tables as errors.

## Examples

Examples of **incorrect** code for `{ "unclosed-table": 2 }`:

```wikitext
{|
| Foo
```

```wikitext
{|
| Foo
{{table end}}
```
