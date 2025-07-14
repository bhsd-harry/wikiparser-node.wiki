# unescaped

❌ By default, this rule reports unescaped `=` characters in external URLs in template parameters as errors.

## Examples

Examples of **incorrect** code for `{ "unescaped": 2 }`:

```wikitext
{{Foo|http://example.com/?bar=baz}}
```

Examples of **correct** code for `{ "unescaped": 0 }`:

```wikitext
{{Foo|http://example.com/?bar=baz}}
```
