# Making a table sortable

<details>
	<summary>Expand</summary>

You can remove bolding from section headers in the content of a page. This example demonstrates the use of [TableToken](./TableToken-%28EN%29).

```js
// Making a table sortable (main)
// The content of a page containing a table
var content = `{| class="wikitable"
! Word
|-
| Foo
|-
| Bar
|}`,
	root = Parser.parse(content),
	table = root.querySelector('table');
if (table) {
	table.classList.add('sortable');
}
assert.equal(
	root,
	`{| class="wikitable sortable"
! Word
|-
| Foo
|-
| Bar
|}`,
);
```

</details>

# Adding a row to a table

<details>
	<summary>Expand</summary>

You can add a row to a table in the content of a page. This example demonstrates the use of [TableToken](./TableToken-%28EN%29) and [`TdToken.innerText`](./TdToken-%28EN%29#innerText).

```js
// Adding a row to a table (main)
// The content of a page containing a table
var content = `{|
! Rank !! Word
|-
| 1 | Foo
|-
| 2 | Bar
|}`,
	root = Parser.parse(content),
	table = root.querySelector('table'),
	rowCount = table?.getRowCount();
if (table) {
	// Insert an empty row at the end of the table
	table.insertTableRow(rowCount, undefined, '');
	table.getNthCell({row: rowCount, column: 0}).innerText = '3';
	table.getNthCell({row: rowCount, column: 1}).innerText = 'Baz';
}
assert.equal(
	root,
	`{|
! Rank !! Word
|-
| 1 | Foo
|-
| 2 | Bar
|-
|3
|Baz
|}`,
);
```

</details>
