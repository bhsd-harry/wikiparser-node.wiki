❌ By default, this rule reports syntax errors in `<math>`, `<chem>` and `<ce>` tags using [texvcjs](https://www.npmjs.com/package/mathoid-texvcjs). This rule is unavailable in the browser version of the package.

# Examples

Examples of **incorrect** code for `{ "invalid-math": 2 }`:

```wikitext
<math>a × b</math>
```

```wikitext
<math>#</math>
```

```wikitext
<math>\vec{a</math>
```

```wikitext
<math>\frac{a}</math>
```

```wikitext
<math>\begin{matrix} a</math>
```

```wikitext
<math>\begin{x}\end{x}</math>
```

```wikitext
<math>\x</math>
```

```wikitext
<math>\ce{H}</math>
```

Examples of **correct** code for `{ "invalid-math": 2 }`:

```wikitext
<math>\vec a</math>
```

```wikitext
<math chem>\ce{H}</math>
```

```wikitext
<chem>\mathit{A} ->[\ce{H}] \mathit{B}</chem>
```
