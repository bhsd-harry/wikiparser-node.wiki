# lonely-http

⚠️ By default, this rule reports plain-text `http://` or `https://` as warnings.

## Examples

Examples of **incorrect** code for `{ "lonely-http": 2 }`:

```wikitext
中文http://example.com
```

Examples of **correct** code for `{ "lonely-http": 2 }`:

```wikitext
[[Special:BookSources/1234567890|ISBN 1234567890]]
```

## Options

### ISBN

This option can be configured to specify the severity of plain-text `ISBN`.

Examples of **incorrect** code for `{ "lonely-http": [ 0, { "ISBN": 2 } ] }`:

```wikitext
ISBN:1234567890
```

Examples of **correct** code for `{ "lonely-http": [ 2, { "ISBN": 0 } ] }`:

```wikitext
ISBN:1234567890
```

### PMID

This option can be configured to specify the severity of plain-text `PMID`.

Examples of **incorrect** code for `{ "lonely-http": [ 0, { "PMID": 2 } ] }`:

```wikitext
PMID:1234567890
```

Examples of **correct** code for `{ "lonely-http": [ 2, { "PMID": 0 } ] }`:

```wikitext
PMID:1234567890
```

### RFC

This option can be configured to specify the severity of plain-text `RFC`.

Examples of **incorrect** code for `{ "lonely-http": [ 0, { "RFC": 2 } ] }`:

```wikitext
RFC:1234567890
```

Examples of **correct** code for `{ "lonely-http": [ 2, { "RFC": 0 } ] }`:

```wikitext
RFC:1234567890
```
