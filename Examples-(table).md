# Other Languages

- [English](./Examples-%28table%29-%28EN%29)

# 让表格可排序

<details>
	<summary>展开</summary>

您可以让页面中的表格支持排序。此示例演示了 [TableToken](./TableToken) 的用法。

```ts
// Making a table sortable (main)
// 包含表格的页面内容
import type {TableToken} from "wikiparser-node";
const content = `{| class="wikitable"
! Word
|-
| Foo
|-
| Bar
|}`,
	root = Parser.parse(content),
	table = root.querySelector<TableToken>("table");
if (table) {
	table.classList.add("sortable");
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

# 向表格添加一行

<details>
	<summary>展开</summary>

您可以在页面中的表格添加一行。此示例演示了 [TableToken](./TableToken) 和 [`TdToken.innerText`](./TdToken#innerText) 的用法。

```ts
// Adding a row to a table (main)
// 包含表格的页面内容
import type {TableToken} from "wikiparser-node";
const content = `{|
! Rank !! Word
|-
| 1 | Foo
|-
| 2 | Bar
|}`,
	root = Parser.parse(content),
	table = root.querySelector<TableToken>("table");
if (table) {
	// 在表格末尾插入一行空行
	const rowCount = table.getRowCount();
	table.insertTableRow(rowCount, undefined, "");
	table.getNthCell({row: rowCount, column: 0})!.innerText = "3";
	table.getNthCell({row: rowCount, column: 1})!.innerText = "Baz";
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
