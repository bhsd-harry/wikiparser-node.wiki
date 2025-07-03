# unescaped

❌ By default, this rule reports unescaped `=` characters in external URLs in template parameters as errors.

## Examples

Examples of **incorrect** code for this rule:

```wikitext
{{Foo|http://example.com/?bar=baz}}
```

Examples of **correct** code for this rule:

```wikitext
http://example.com/?bar=baz

{{Foo|1=http://example.com/?bar=baz}}

{{Foo|http://example.com/?bar{{=}}baz}}
```
