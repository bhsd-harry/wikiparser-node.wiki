# syntax-like

❌ By default, this rule reports plain text that look like certain Wikitext syntax as errors.

# Examples

Examples of **correct** code for `{ "syntax-like": 2 }`:

```wikitext
Foo
==Bar

```

```wikitext
Foo
==Bar[//example.com ==]
```

```wikitext
Foo
#redirect
:[[Bar]]
```

## Options

### heading

This option can be configured to specify the severity of heading-like text.

Examples of **incorrect** code for `{ "syntax-like": [ 0, { "heading": 2 } ] }`:

```wikitext

==Foo== . 

```

```wikitext

=={{Foo
|Bar}}== . 

```

```wikitext

==[[Foo|
Bar]]==

```

```wikitext
<poem>
Foo
==Bar==
</poem>
```

Examples of **correct** code for `{ "syntax-like": [ 2, { "heading": 0 } ] }`:

```wikitext

==Foo== . 

```

```wikitext

=={{Foo
|Bar}}== . 

```

```wikitext

==[[Foo|
Bar]]==

```

```wikitext
<poem>
Foo
==Bar==
</poem>
```

### redirect

This option can be configured to specify the severity of redirect-like text.

Examples of **incorrect** code for `{ "syntax-like": [ 0, { "redirect": 2 } ] }`:

```wikitext
Foo
#redirect: [[Bar]]
```

```wikitext
Foo
#REDIRECT
 [[File:Bar]]
```

Examples of **correct** code for `{ "syntax-like": [ 2, { "redirect": 0 } ] }`:

```wikitext
Foo
#redirect: [[Bar]]
```

```wikitext
Foo
#REDIRECT
 [[File:Bar]]
```
