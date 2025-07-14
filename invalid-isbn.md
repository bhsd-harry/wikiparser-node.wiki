# invalid-isbn

❌ By default, this rule reports invalid ISBN as errors.

## Examples

Examples of **incorrect** code for `{ "invalid-isbn": 2 }`:

```wikitext
ISBN 1234567890
```

Examples of **correct** code for `{ "invalid-isbn": 0 }`:

```wikitext
ISBN 1234567890
```
