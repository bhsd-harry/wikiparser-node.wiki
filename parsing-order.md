# parsing-order

❌ By default, this rule reports wrong wikitext due to the parsing order as errors.

## Options

### ext

This option can be configured to specify the severity of extension tags (except `<nowiki>`) in HTML tag attributes.

Examples of **incorrect** code for `{ "parsing-order": [ 0, { "ext": 2 } ] }`:

```wikitext
<br id="<ref>foo</ref>">
```

Examples of **correct** code for `{ "parsing-order": [ 2, { "ext": 0 } ] }`:

```wikitext
<br id="<ref>foo</ref>">
```

### heading

This option can be configured to specify the severity of section headings in tag attributes.

Examples of **incorrect** code for `{ "parsing-order": [ 0, { "heading": 2 } ] }`:

```wikitext
<br
==foo==
>
```

Examples of **correct** code for `{ "parsing-order": [ 2, { "heading": 0 } ] }`:

```wikitext
<br
==foo==
>
```

### html

This option can be configured to specify the severity of HTML tags in table attributes.

Examples of **incorrect** code for `{ "parsing-order": [ 0, { "html": 2 } ] }`:

```wikitext
{|<br>
|}
```

Examples of **correct** code for `{ "parsing-order": [ 2, { "html": 0 } ] }`:

```wikitext
{|<br>
|}
```

### templateInTable

⚠️ By default, this rule reports parsing-order issues inside transclusion in table attributes as warnings. This can be configured by providing a `templateInTable` option with a severity value.

Examples of **incorrect** code for `{ "parsing-order": [ 0, { "templateInTable": 2 } ] }`:

```wikitext
{|{{Foo|1=
==Bar==
}}
|}
```

```wikitext
{|{{Foo|Bar
<br>}}
|}
```

```wikitext
{|{{Foo|Bar
<pre>Baz</pre>}}
|}
```

Examples of **correct** code for `{ "parsing-order": [ 2, { "templateInTable": 0 } ] }`:

```wikitext
{|{{Foo|1=
==Bar==
}}
|}
```

```wikitext
{|{{Foo|Bar
<br>}}
|}
```

```wikitext
{|{{Foo|Bar
<pre>Baz</pre>}}
|}
```
