# bold-header

⚠️ By default, this rule reports bolding in section headers as warnings.

## Examples

Examples of **incorrect** code for `{ "bold-header": 2 }`:

```wikitext
=='''Foo'''==
```

Examples of **correct** code for `{ "bold-header": 0 }`:

```wikitext
=='''Foo'''==
```

## Options

### tag name

This rule can be configured for specific HTML tags (`<b>` and `<strong>`) by providing an object with the tag name as the key and the severity as the value.

Examples of **incorrect** code for `{ "bold-header": [ 0, { "b": 2 } ] }`:

```wikitext
==<b>Foo</b>==
```

Examples of **correct** code for `{ "bold-header": [ 2, { "b": 0 } ] }`:

```wikitext
==<b>Foo</b>==
```
