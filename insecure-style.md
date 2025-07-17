# insecure-style

❌ By default, this rule reports insecure inline styles as errors.

## Examples

Examples of **incorrect** code for `{ "insecure-style": 2 }`:

```wikitext
<br style="cursor: url('http://example.com/cursor.png')">
```

Examples of **correct** code for `{ "insecure-style": 0 }`:

```wikitext
<br style="cursor: url('http://example.com/cursor.png')">
```
