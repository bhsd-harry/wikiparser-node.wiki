# TableToken
表格。

## 原型属性<a id="tabletoken.prototype.properties"></a>

**closed**: boolean<a id="tabletoken.closed"></a>  
- 表格是否闭合。

```js
var root = Parser.parse('{|\n!a\n|-\n|b'),
    table = root.firstChild;
assert(table.closed === false);
```

## 原型方法<a id="tabletoken.prototype.methods"></a>

**printLayout**(): void<a id="tabletoken.printlayout"></a>  
- 打印表格布局。

```js
var root = Parser.parse('{|\n!rowspan=2 colspan=2| ||\n|-\n|\n|-\n| ||colspan=2|\n|}'),
    table = root.firstChild;
table.printLayout();
```

**getRowCount**(): number<a id="tabletoken.getrowcount"></a>  
- 表格的有效行数。

```js
var root = Parser.parse('{|\n|\n|-\n|}'),
    table = root.firstChild;
assert.strictEqual(table.getRowCount(), 1); // 表格首行可以直接写在 TableToken 下，没有内容的表格行是无效行。
```

**getNthRow**(n: number): TrToken<a id="tabletoken.getnthrow"></a>  
- 第 `n` 个有效行。

```js
var root = Parser.parse('{|\n|rowspan=2| ||\n|-\n|\n|}'),
    table = root.firstChild;
assert.strictEqual(table.getNthRow(0), table);
assert.strictEqual(table.getNthRow(1), table.querySelector('tr'));
```

|表格示意|
|:-:|
|<table><tr><td rowspan=2>第 0 行</td><td>第 0 行</td></tr><tr><td>第 1 行</td></tr></table>|

**getNthCell**(coords: {row: number, column: number}\|{x: number, y: number}): [TdToken](./11.-TdToken)<a id="tabletoken.getnthcell"></a>  
- 获取指定位置的单元格，指定位置可以基于 raw HTML 或渲染后的表格。

```js
var root = Parser.parse('{|\n|rowspan=2 colspan=2| ||\n|-\n|\n|-\n| || ||\n|}'),
    table = root.firstChild,
    td = table.querySelector('td');
assert.strictEqual(table.getNthCell({row: 0, column: 0}), td);
assert.strictEqual(table.getNthCell({x: 1, y: 1}), td); // 该单元格跨了 2 行 2 列
```

|(row, column)|(y, x)|
|:-:|:-:|
|<table><tr><td rowspan=2 colspan=2 align="center">(0, 0)</td><td>(0, 1)</td></tr><tr><td>(1, 0)</td></tr><tr><td>(2, 0)</td><td>(2, 1)</td><td>(2, 2)</td></table>|<table><tr><td rowspan=2 colspan=2 align="center">(0, 0), (0, 1)<br>(1, 0), (1, 1)</td><td>(0, 2)</td></tr><tr><td>(1, 2)</td></tr><tr><td>(2, 0)</td><td>(2, 1)</td><td>(2, 2)</td></tr></table>|

**getFullRow**(y: number): Map\<[TdToken](./11.-TdToken), boolean><a id="tabletoken.getfullrow"></a>  
- 获取一行的所有单元格。

```js
var root = Parser.parse('{|\n|rowspan=2| ||\n|-\n|\n|}'),
    table = root.firstChild,
    [a,, c] = table.querySelectorAll('td');
assert.deepStrictEqual(table.getFullRow(1), new Map([[a, false], [c, true]])); // 起始位置位于该行的单元格值为 `true`
```

|表格|选中第 1 行|
|:-:|:-:|
|<table><tr><td rowspan=2>&nbsp;</td><td>&nbsp;</td></tr><tr><td>&nbsp;</td></tr></table>|<table><tr><td rowspan=2>`false`</td><td>&nbsp;</td></tr><tr><td>`true`</td></tr></table>|

**getFullCol**(x: number): Map\<[TdToken](./11.-TdToken), boolean><a id="tabletoken.getfullcol"></a>  
- 获取一列的所有单元格。

```js
var root = Parser.parse('{|\n|colspan=2|\n|-\n| ||\n|}'),
    table = root.firstChild,
    [a,, c] = table.querySelectorAll('td');
assert.deepStrictEqual(table.getFullCol(1), new Map([[a, false], [c, true]])); // 起始位置位于该列的单元格值为 `true`
```

|表格|选中第 1 列|
|:-:|:-:|
|<table><tr><td colspan=2>&nbsp;</td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></table>|<table><tr><td colspan=2 align="center">`false`</td></tr><tr><td>&nbsp;</td><td>`true`</td></tr></table>|

**formatTableRow**(y: number, attr: string\|Record\<string, string\|boolean>, multiRow?: boolean = false): void<a id="tabletoken.formattablerow"></a>  
- 批量设置一行单元格的属性。

```js
var root = Parser.parse('{|\n|rowspan=2| ||\n|-\n|\n|}'),
    table = root.firstChild;
table.formatTableRow(1, 'th'); // `multiRow` 为假时忽略起始位置不在该行的单元格
assert.strictEqual(root.toString(), '{|\n|rowspan=2| ||\n|-\n!\n|}');
```

|原表格|将第 1 行设为`<th>`<br>`multiRow = false`|将第 1 行设为`<th>`<br>`multiRow = true`|
|:-:|:-:|:-:|
|<table><tr><td rowspan=2 align="center">td</td><td>td</td></tr><tr><td>td</td></tr></table>|<table><tr><td rowspan=2>td</td><td>td</td></tr><tr><th>th</th></tr></table>|<table><tr><th rowspan=2>th</th><td>td</td></tr><tr><th>th</th></tr></table>|

**formatTableCol**(x: number, attr: string\|Record\<string, string\|boolean>, multiCol?: boolean = false): void<a id="tabletoken.formattablecol"></a>  
- 批量设置一列单元格的属性。

```js
var root = Parser.parse('{|\n|colspan=2|\n|-\n| ||\n|}'),
    table = root.firstChild;
table.formatTableCol(1, 'th', true); // `multiCol` 为真时包含起始位置不在该列的单元格
assert.strictEqual(root.toString(), '{|\n!colspan=2|\n|-\n| \n!\n|}');
```

|原表格|将第 1 列设为`<th>`<br>`multiCol = false`|将第 1 列设为`<th>`<br>`multiCol = true`|
|:-:|:-:|:-:|
|<table><tr><td colspan=2>td</td></tr><tr><td>td</td><td>td</td></tr></table>|<table><tr><td colspan=2>td</td></tr><tr><td>td</td><th>th</th></tr></table>|<table><tr><th colspan=2>th</th></tr><tr><td>td</td><th>th</th></tr></table>|

**fillTableRow**(y: number, inner: string, subtype?: 'td'\|'th' = 'td', attr?: Record\<string, string>): void<a id="tabletoken.filltablerow"></a>  
- 填补表格行中缺失的单元格。

```js
var root = Parser.parse('{|\n|a||rowspan=2|b||c\n|-\n|d\n|}'),
    table = root.firstChild;
table.fillTableRow(1, 'e', 'th', {class: 'missing'});
assert.strictEqual(root.toString(), '{|\n|a||rowspan=2|b||c\n|-\n|d\n!class="missing"|e\n|}');
```

|原表格|填补第 1 行|
|:-:|:-:|
|<table><tr><td>a</td><td rowspan=2>b</td><td>c</td></tr><tr><td>d</td></tr></table>|<table><tr><td>a</td><td rowspan=2>b</td><td>c</td></tr><tr><td>d</td><th>e</th></tr></table>|

**fillTable**(inner: string, subtype?: 'td'\|'th' = 'td', attr?: Record\<string, string>): void<a id="tabletoken.filltable"></a>  
- 填补表格中缺失的单元格。

```js
var root = Parser.parse('{|\n|a||rowspan=2|b||rowspan=3|c||d\n|-\n|e\n|-\n|f\n|}'),
    table = root.firstChild;
table.fillTable('g', 'th');
assert.strictEqual(root.toString(), '{|\n|a||rowspan=2|b||rowspan=3|c||d\n|-\n|e\n!g\n|-\n|f\n!g\n!g\n|}');
```

|原表格|填补后|
|:-:|:-:|
|<table><tr><td>a</td><td rowspan=2>b</td><td rowspan=3>c</td><td>d</td></tr><tr><td>e</td></tr><tr><td>f</td></tr></table>|<table><tr><td>a</td><td rowspan=2>b</td><td rowspan=3>c</td><td>d</td></tr><tr><td>e</td><th>g</th></tr><tr><td>f</td><th>g</th><th>g</th></tr></table>|

**insertTableRow**(row: number, attr: Record\<string, string\|boolean>, inner?: string, subtype?: 'td'\|'th' = 'td', innerAttr?: Record\<string, string\|boolean>): TrToken<a id="tabletoken.inserttablerow"></a>  
- 插入空行或一行单元格。

```js
var root = Parser.parse('{|\n|a||rowspan=2|b||c\n|-\n|d||e\n|}'),
    table = root.firstChild;
table.insertTableRow(1, {class: 'tr'}); // 不填写 `inner` 等后续参数时会插入一个空行，且此时是无效行。
table.insertTableRow(1, {}, 'f', 'th', {class: 'th'});
assert.strictEqual(root.toString(), '{|\n|a||rowspan="3"|b||c\n|-class="tr"\n|-\n!class="th"|f\n!class="th"|f\n|-\n|d||e\n|}');
```

|原表格|插入 1 行|
|:-:|:-:|
|<table><tr><td>a</td><td rowspan=2>b</td><td>c</td></tr><tr><td>d</td><td>e</td></tr></table>|<table><tr><td>a</td><td rowspan=3>b</td><td>c</td></tr><tr><th>f</th><th>f</th></tr><tr><td>d</td><td>e</td></tr></table>|

**insertTableCol**(x: number, inner: string, subtype?: 'td'\|'th' = 'td', attr?: Record\<string, string\|boolean>): void<a id="tabletoken.inserttablecol"></a>  
- 插入一列单元格。

```js
var root = Parser.parse('{|\n|colspan=2|a\n|-\n|b||c\n|}'),
    table = root.firstChild;
table.insertTableCol(1, 'd', 'th', {class: 'th'});
assert.strictEqual(root.toString(), '{|\n|colspan="3"|a\n|-\n|b\n!class="th"|d\n|c\n|}');
```

|原表格|插入 1 列|
|:-:|:-:|
|<table><tr><td colspan=2 align="center">a</td></tr><tr><td>b</td><td>c</td></tr></table>|<table><tr><td colspan=3 align="center">a</td></tr><tr><td>b</td><th>d</th><td>c</td></tr></table>|

**insertTableCell**(inner: string, coords: {row: number, column: number}\|{x: number, y: number}, subtype?: 'td'\|'th' = 'td', attr?: Record\<string, string\|boolean>): [TdToken](./11.-TdToken)<a id="tabletoken.inserttablecell"></a>  
- 插入一个单元格。

```js
var root = Parser.parse('{|\n|rowspan=2 colspan=2|a||b\n|-\n|c\n|-\n|d||e||f\n|}'),
    table = root.firstChild;
table.insertTableCell('g', {row: 0, column: 2}, 'th');
table.insertTableCell('h', {x: 2, y: 1}, 'th', {rowspan: 2});
assert.strictEqual(root.toString(), '{|\n|rowspan=2 colspan=2|a||b\n!g\n|-\n!rowspan="2"|h\n|c\n|-\n|d||e||f\n|}');
```

|原表格|插入 2 格|
|:-:|:-:|
|<table><tr><td rowspan=2 colspan=2 align="center">a</td><td>b</td></tr><tr><td>c</td></tr><tr><td>d</td><td>e</td><td>f</td></tr></table>|<table><tr><td rowspan=2 colspan=2 align="center">a</td><td>b</td><th>g</th></tr><tr><th rowspan=2>h</th><td>c</td></tr><tr><td>d</td><td>e</td><td>f</td></tr></table>

**removeTableRow**(y: number): TrToken<a id="tabletoken.removetablerow"></a>  
- 删除一行。

```js
var root = Parser.parse('{|\n|rowspan=2|a||b||c\n|-\n!rowspan=2 class="th"|d||e\n|-\n|f||g\n|}'),
    table = root.firstChild;
table.removeTableRow(1);
assert.strictEqual(root.toString(), '{|\n|a||b||c\n|-\n|f\n!class="th"|\n|g\n|}'); // 自动调整跨行单元格的 rowspan
```

|原表格|删除第 1 行|
|:-:|:-:|
|<table><tr><td rowspan=2>a</td><td>b</td><td>c</td></tr><tr><th rowspan=2>d</th><th>e</th></tr><tr><td>f</td><td>g</td></tr></table>|<table><tr><td>a</td><td>b</td><td>c</td></tr><tr><td>f</td><td></td><td>g</td></tr></table>|

**removeTableCol**(x: number): void<a id="tabletoken.removetablecol"></a>  
- 删除一列。

```js
var root = Parser.parse('{|\n|colspan=2|a||b\n|-\n|c\n!colspan=2 class="th"|d\n|-\n|e\n!f\n|g\n|}'),
    table = root.firstChild;
table.removeTableCol(1);
assert.strictEqual(root.toString(), '{|\n|a||b\n|-\n|c\n! class="th"|\n|-\n|e\n|g\n|}'); // 自动调整跨列单元格的 colspan
```

|原表格|删除第 1 列|
|:-:|:-:|
|<table><tr><td colspan=2 align="center">a</td><td>b</td></tr><tr><td>c</td><th colspan=2>d</th></tr><tr><td>e</td><th>f</th><td>g</td></tr></table>|<table><tr><td>a</td><td>b</td></tr><tr><th>c</th><th></th></tr><tr><td>e</td><td>g</td></tr></table>|

**mergeCells**(xlim: [number, number], ylim: [number, number]): [TdToken](./11.-TdToken)<a id="tabletoken.mergecells"></a>  
- 合并单元格。

```js
var root = Parser.parse('{|\n!a\n|b||c\n|-\n|d||e||f\n|-\n|g||h||i\n|}'),
    table = root.firstChild;
table.mergeCells([0, 2], [0, 2]); // 被合并的单元格的属性和内部文本均会丢失
assert.strictEqual(root.toString(), '{|\n!rowspan="2" colspan="2"|a\n|c\n|-\n|f\n|-\n|g||h||i\n|}');
```

|原表格|合并单元格|
|:-:|:-:|
|<table><tr><th>a</th><td>b</td><td>c</td></tr><tr><td>d</td><td>e</td><td>f</td></tr><tr><td>g</td><td>h</td><td>i</td></tr></table>|<table><tr><th rowspan=2 colspan=2>a</th><td>c</td></tr><tr><td>f</td></tr><tr><td>g</td><td>h</td><td>i</td></tr></table>|

**splitIntoRows**(coords: {row: number, column: number}\|{x: number, y: number}): void<a id="tabletoken.splitintorows"></a>  
- 将单元格分裂到不同行。

```js
var root = Parser.parse('{|\n|a||b\n!rowspan=3|c\n|-\n|d\n|-\n|e||f\n|}'),
    table = root.firstChild;
table.splitIntoRows({x: 2, y: 0});
assert.strictEqual(root.toString(), '{|\n|a||b\n!c\n|-\n|d\n|-\n|e||f\n!\n|}'); // 第 1 行由于缺失第 1 列的单元格，分裂后的第 2 列不会保留
```

|原表格|按行分裂单元格|
|:-:|:-:|
|<table><tr><td>a</td><td>b</td><th rowspan=3>c</th></tr><tr><td>d</td></tr><tr><td>e</td><td>f</td></tr></table>|<table><tr><td>a</td><td>b</td><th>c</th></tr><tr><td>d</td></tr><tr><td>e</td><td>f</td><th></th></tr></table>|

**splitIntoCols**(coords: {row: number, column: number}\|{x: number, y: number}): void<a id="tabletoken.splitintocols"></a>  
- 将单元格分裂到不同列。

```js
var root = Parser.parse('{|\n!colspan=2 class="th"|a\n|}'),
    table = root.firstChild;
table.splitIntoCols({x: 1, y: 0});
assert.strictEqual(root.toString(), '{|\n! class="th"|a\n!class="th"|\n|}'); // 分裂继承属性
```

|原表格|按列分裂单元格|
|:-:|:-:|
|<table><tr><th colspan=2>a</th></tr></table>|<table><tr><th>a</th><th>&nbsp;</th></tr></table>|

**splitIntoCells**(coords: {row: number, column: number}\|{x: number, y: number}): void<a id="tabletoken.splitintocells"></a>  
- 将单元格分裂成最小单元格。

```js
var root = Parser.parse('{|\n!rowspan=2 colspan=2|a\n|b\n|-\n|c\n|-\n|d||e||f\n|}'),
    table = root.firstChild;
table.splitIntoCells({x: 0, y: 0});
assert.strictEqual(root.toString(), '{|\n! |a\n!\n|b\n|-\n!\n!\n|c\n|-\n|d||e||f\n|}');
```

|原表格|分裂单元格|
|:-:|:-:|
|<table><tr><th rowspan=2 colspan=2>a</th><td>b</td></tr><tr><td>c</td></tr><tr><td>d</td><td>e</td><td>f</td></tr></table>|<table><tr><th>a</th><th></th><td>b</td></tr><tr><th></th><th></th><td>c</td></tr><tr><td>d</td><td>e</td><td>f</td></tr></table>|

**replicateTableRow**(row: number): TrToken<a id="tabletoken.replicatetablerow"></a>  
- 复制一行并插入该行之前

```js
var root = Parser.parse('{|\n|rowspan=2|a||b||c\n|-\n!rowspan=2|d||e\n|-\n|f||g\n|}'),
    table = root.firstChild;
table.replicateTableRow(1);
assert.strictEqual(root.toString(), '{|\n|rowspan="3"|a||b||c\n|-\n!d||e\n|-\n!rowspan=2|d||e\n|-\n|f||g\n|}'); // 复制行内的单元格`rowspan`总是为1
```

|原表格|复制第 1 行|
|:-:|:-:|
|<table><tr><td rowspan=2>a</td><td>b</td><td>c</td></tr><tr><th rowspan=2>d</th><th>e</th></tr><tr><td>f</td><td>g</td></tr></table>|<table><tr><td rowspan=3>a</td><td>b</td><td>c</td></tr><tr><th>d</th><th>e</th></tr><tr><th rowspan=2>d</th><th>e</th></tr><tr><td>f</td><td>g</td></tr></table>|

**replicateTableCol**(x: number): [TdToken](./11.-TdToken)[]<a id="tabletoken.replicatetablecol"></a>  
- 复制一列并插入该列之前

```js
var root = Parser.parse('{|\n|colspan=2|a||b\n|-\n|c\n!colspan=2|d\n|-\n|e\n!f\n|g\n|}'),
    table = root.firstChild;
table.replicateTableCol(1);
assert.strictEqual(root.toString(), '{|\n|colspan="3"|a||b\n|-\n|c\n!d\n!colspan=2|d\n|-\n|e\n!f\n!f\n|g\n|}'); // 复制列内的单元格`colspan`总是为1
```

|原表格|复制第 1 列|
|:-:|:-:|
|<table><tr><td colspan=2 align="center">a</td><td>b</td></tr><tr><td>c</td><th colspan=2>d</th></tr><tr><td>e</td><th>f</th><td>g</td></tr></table>|<table><tr><td colspan=3 align="center">a</td><td>b</td></tr><tr><td>c</td><th>d</th><th colspan=2>d</th></tr><tr><td>e</td><th>f</th><th>f</th><td>g</td></tr></table>|

**moveTableRowBefore**(y: number, before: number): TrToken<a id="tabletoken.movetablerowbefore"></a>  
- 移动表格行。

```js
var root = Parser.parse('{|\n|rowspan=2|a||b||c||d\n|-\n|colspan=2|e||f\n|-\n|rowspan=2|g||h||i||j\n|-\n!rowspan=2|k||colspan=2|l\n|-\n|m||n||o\n|}'),
    table = root.firstChild;
table.moveTableRowBefore(3, 1);
assert.strictEqual(root.toString(), '{|\n|rowspan="3"|a||b||c||d\n|-\n!k||colspan=2|l\n|-\n|colspan=2|e||f\n|-\n|g||h||i||j\n|-\n|m\n!\n|n||o\n|}');
```

|原表格|移动第 3 行至第 1 行前|
|:-:|:-:|
|<table><tr><td rowspan=2>a</td><td>b</td><td>c</td><td>d</td></tr><tr><td colspan=2 align="center">e</td><td>f</td></tr><tr><td rowspan=2>g</td><td>h</td><td>i</td><td>j</td></tr><tr><th rowspan=2>k</th><th colspan=2>l</th></tr><tr><td>m</td><td>n</td><td>o</td></tr></table>|<table><tr><td rowspan=3>a</td><td>b</td><td>c</td><td>d</td></tr><tr><th>k</th><th colspan=2>l</th></tr><tr><td colspan=2 align="center">e</td><td>f</td></tr><tr><td>g</td><td>h</td><td>i</td><td>j</td></tr><tr><td>m</td><th></th><td>n</td><td>o</td></tr></table>|

**moveTableRowAfter**(y: number, after: number): TrToken<a id="tabletoken.movetablerowafter"></a>  
- 移动表格行。

```js
var root = Parser.parse('{|\n|rowspan=2|a||colspan=2|b||c\n|-\n|d||e||f\n|-\n|rowspan=2|g||h||i||j\n|-\n!rowspan=2|k||colspan=2|l\n|-\n|m||n||o\n|}'),
    table = root.firstChild;
table.moveTableRowAfter(3, 0);
assert.strictEqual(root.toString(), '{|\n|rowspan="3"|a||colspan=2|b||c\n|-\n!k||colspan=2|l\n|-\n|d||e||f\n|-\n|g||h||i||j\n|-\n|m\n!\n|n||o\n|}');
```

|原表格|移动第 3 行至第 0 行后|
|:-:|:-:|
|<table><tr><td rowspan=2>a</td><td colspan=2 align="center">b</td><td>c</td></tr><tr><td>d</td><td>e</td><td>f</td></tr><tr><td rowspan=2>g</td><td>h</td><td>i</td><td>j</td></tr><tr><th rowspan=2>k</th><th colspan=2>l</th></tr><tr><td>m</td><td>n</td><td>o</td></tr></table>|<table><tr><td rowspan=3>a</td><td colspan=2 align="center">b</td><td>c</td></tr><tr><th>k</th><th colspan=2>l</th></tr><tr><td>d</td><td>e</td><td>f</td></tr><tr><td>g</td><td>h</td><td>i</td><td>j</td></tr><tr><td>m</td><th></th><td>n</td><td>o</td></tr></table>|

**moveTableColBefore**(x: number, before: number): void<a id="tabletoken.movetablecolbefore"></a>  
- 移动表格列。

```js
var root = Parser.parse('{|\n|colspan=2|a||colspan=2|b||c\n|-\n|d||rowspan=2|e||f\n!colspan=2|g\n|-\n|h||i\n!rowspan=2|j\n|k\n|-\n|l||m||n||o\n|}'),
    table = root.firstChild;
table.moveTableColBefore(3, 1);
assert.strictEqual(root.toString(), '{|\n|colspan="3"|a||b||c\n|-\n|d\n!g\n|rowspan=2|e||f\n!\n|-\n|h\n!rowspan=2|j\n|i\n|k\n|-\n|l||m||n||o\n|}');
```

|原表格|移动第 3 列至第 1 列前|
|:-:|:-:|
|<table><tr><td colspan=2 align="center">a</td><td colspan=2 align="center">b</td><td>c</td></tr><tr><td>d</td><td rowspan=2>e</td><td>f</td><th colspan=2>g</th></tr><tr><td>h</td><td>i</td><th rowspan=2>j</th><td>k</td></tr><tr><td>l</td><td>m</td><td>n</td><td>o</td></tr></table>|<table><tr><td colspan=3 align="center">a</td><td>b</td><td>c</td></tr><tr><td>d</td><th>g</th><td rowspan=2>e</td><td>f</td><th></th></tr><tr><td>h</td><th rowspan=2>j</th><td>i</td><td>k</td></tr><tr><td>l</td><td>m</td><td>n</td><td>o</td></tr></table>|

**moveTableColAfter**(x: number, after: number): void<a id="tabletoken.movetablecolafter"></a>  
- 移动表格列。

```js
var root = Parser.parse('{|\n|colspan=2|a||colspan=2|b||c\n|-\n|rowspan=2|d||e||f\n!colspan=2|g\n|-\n|h||i\n!rowspan=2|j\n|k\n|-\n|l||m||n||o\n|}'),
    table = root.firstChild;
table.moveTableColAfter(3, 0);
assert.strictEqual(root.toString(), '{|\n|colspan="3"|a||b||c\n|-\n|rowspan=2|d\n!g\n|e||f\n!\n|-\n!rowspan=2|j\n|h||i\n|k\n|-\n|l||m||n||o\n|}');
```

|原表格|移动第 3 列至第 0 列后|
|:-:|:-:|
|<table><tr><td colspan=2 align="center">a</td><td colspan=2 align="center">b</td><td>c</td></tr><tr><td rowspan=2>d</td><td>e</td><td>f</td><th colspan=2>g</th></tr><tr><td>h</td><td>i</td><th rowspan=2>j</th><td>k</td></tr><tr><td>l</td><td>m</td><td>n</td><td>o</td></tr></table>|<table><tr><td colspan=3 align="center">a</td><td>b</td><td>c</td></tr><tr><td rowspan=2>d</td><th>g</th><td>e</td><td>f</td><th></th></tr><tr><th rowspan=2>j</th><td>h</td><td>i</td><td>k</td></tr><tr><td>l</td><td>m</td><td>n</td><td>o</td></tr></table>|

**escape**(): void<a id="tabletoken.escape"></a>  
- 转义表格语法。

```js
var root = Parser.parse('{|\n!a||b\n|-\n|c\n|d\n|}'),
    table = root.firstChild;
table.escape();
assert.strictEqual(root.toString(), '{{(!}}\n!a{{!!}}b\n{{!}}-\n{{!}}c\n{{!}}d\n{{!)}}');
```