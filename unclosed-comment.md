# unclosed-comment

⚠️ By default, this rule reports unclosed HTML comments as warnings.

## Examples

Examples of **incorrect** code for `{ "unclosed-comment": 2 }`:

```wikitext
<!-- Foo
```

Examples of **correct** code for `{ "unclosed-comment": 0 }`:

```wikitext
<!-- Foo
```

## Options

### include

By default, this rule also checks for unclosed `<includeonly>` tags. You can configure this behavior by providing an `include` option.

Examples of **incorrect** code for `{ "unclosed-comment": [ 0, { "include": 2 } ] }`:

```wikitext
<includeonly>Foo
```

Examples of **correct** code for `{ "unclosed-comment": [ 2, { "include": 0 } ] }`:

```wikitext
<includeonly>Foo
```
