❌ By default, this rule reports internal links inside external links as errors. See also: [Help:Lint errors/wikilink-in-extlink](https://www.mediawiki.org/wiki/Help:Lint_errors/wikilink-in-extlink).

# Examples

Examples of **incorrect** code for `{ "nested-link": 2 }`:

```wikitext
[//example.com [[Foo]]]
```

Examples of **correct** code for `{ "nested-link": 2 }`:

```wikitext
[//example.com [[File:Example.jpg|link=]]]
```

```wikitext
[//example.com [[File:Foo.mp3]]]
```

# Options

## file

This rule also reports file links inside external links. This behavior can be configured by providing a `file` option with a severity value.

Examples of **incorrect** code for `{ "nested-link": [ 0, { "file": 2 } ] }`:

```wikitext
[//example.com [[File:Example.jpg|link=Foo]]Bar]
```

Examples of **correct** code for `{ "nested-link": [ 2, { "file": 0 } ] }`:

```wikitext
[//example.com [[File:Example.jpg|link=Foo]]Bar]
```

## ref

This rule also reports `<ref>` tags inside internal or external links. This behavior can be configured by providing a `ref` option with a severity value.

Examples of **incorrect** code for `{ "nested-link": [ 0, { "ref": 2 } ] }`:

```wikitext
[[Foo|<ref name=Bar/>]]
```

```wikitext
[//example.com <ref>Foo</ref>]
```

Examples of **correct** code for `{ "nested-link": [ 2, { "ref": 0 } ] }`:

```wikitext
[[Foo|<ref name=Bar/>]]
```

```wikitext
[//example.com <ref>Foo</ref>]
```
