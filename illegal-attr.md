# illegal-attr

❌ By default, this rule reports illegal attributes of extension tags and HTML tags as errors.

## Examples

Examples of **correct** code for `{ "illegal-attr": 2 }`:

```wikitext
<poem data-foo="foo" />
```

```wikitext
<div itemscope itemtype="https://schema.org/Product"></div>
```

```wikitext
<div tabindex="0"></div>
```

```wikitext
<ol type="1"></ol>
```

```wikitext
<br xmlns:foo="1">
```

```wikitext
<link itemprop="url" href="https://example.com">
```

## Options

### tabindex

This option can be configured to specify the severity of an non-zero tabindex.

Examples of **incorrect** code for `{ "illegal-attr": [ 0, { "tabindex": 2 } ] }`:

```wikitext
<br tabindex="1">
```

Examples of **correct** code for `{ "illegal-attr": [ 2, { "tabindex": 0 } ] }`:

```wikitext
<br tabindex="1">
```

### unknown

This option can be configured to specify the severity of unknown attribute names.

Examples of **incorrect** code for `{ "illegal-attr": [ 0, { "unknown": 2 } ] }`:

```wikitext
<ref id="foo">Bar</ref>
```

```wikitext
<br accesskey="b">
```

```wikitext
<br foo="bar">
```

```wikitext
<poem data-mw="foo" />
```

```wikitext
<meta itemprop="name" content="foo" class="bar">
```

```wikitext
<div itemtype="https://schema.org/Product"></div>
```

Examples of **correct** code for `{ "illegal-attr": [ 2, { "unknown": 0 } ] }`:

```wikitext
<ref id="foo">Bar</ref>
```

```wikitext
<br accesskey="b">
```

```wikitext
<br foo="bar">
```

```wikitext
<poem data-mw="foo" />
```

```wikitext
<meta itemprop="name" content="foo" class="bar">
```

```wikitext
<div itemtype="https://schema.org/Product"></div>
```

### value

This option can be configured to specify the severity of invalid attribute values.

Examples of **incorrect** code for `{ "illegal-attr": [ 0, { "value": 2 } ] }`:

```wikitext
<ol type="foo"></ol>
```

```wikitext
<br xmlns:foo="javascript:alert(1)">
```

```wikitext
<link itemprop="url" href="foo">
```

Examples of **correct** code for `{ "illegal-attr": [ 2, { "value": 0 } ] }`:

```wikitext
<ol type="foo"></ol>
```

```wikitext
<br xmlns:foo="javascript:alert(1)">
```

```wikitext
<link itemprop="url" href="foo">
```
