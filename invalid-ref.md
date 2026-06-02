❌ By default, this rule reports invalid `<ref>` tags as errors.

# Examples

Examples of **incorrect** code for `{ "invalid-ref": 2 }`:

```wikitext
<ref/>
```

```wikitext
<ref follow=1>content</ref>
```

```wikitext
<ref name=name follow=name>content</ref>
```

```wikitext
<references><ref name=name/></references>
```

```wikitext
<references><ref>content</ref></references>
```

Examples of **correct** code for `{ "invalid-ref": 2 }`:

```wikitext
<ref>content</ref>
```

```wikitext
<ref name=name />
```

```wikitext
<ref follow=name>content</ref>
```

```wikitext
<references><ref name=name>content</ref></references>
```
