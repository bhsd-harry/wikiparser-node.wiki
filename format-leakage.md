# format-leakage

❌ By default, this rule reports format leakage in the TOC because of unclosed formatting tags in the header as errors.

## Options

### apostrophe

By default, this rule also reports unclosed apostrophes in headers. You can configure this behavior by passing an object with an `apostrophe` property.

Examples of **incorrect** code for `{ "format-leakage": [ 0, { "apostrophe": 2 } ] }`:

```wikitext
==''Foo==
```

Examples of **correct** code for `{ "format-leakage": [ 2, { "apostrophe": 0 } ] }`:

```wikitext
==''Foo==
```
