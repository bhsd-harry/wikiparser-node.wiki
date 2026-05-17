⚠️ By default, this rule reports blank alt attribute in images as warnings. However, blank alt attributes may be appropriate for decorative images, and you can disable this rule in such cases.

# Examples

Examples of **incorrect** code for `{ "blank-alt": 2 }`:

```wikitext
[[File:Foo.jpg|alt=]]
```

```wikitext
<gallery>Foo.jpg|alt=</gallery>
```
