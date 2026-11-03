- [Interfaces](#interfaces)
	- [AST](#ast)
	- [ExtendedAST 🌐](#extendedast)
	- [Config ✅](#config)
	- [Frame](#frame)
	- [LintConfig ✅](#lintconfig)
	- [LintError ✅](#linterror)
	- [LintError.Fix ✅](#linterrorfix)

# Other Languages

- [English](./types-%28EN%29)

# Interfaces

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#浏览器版本) 版本中可用。  
🌐 在 [Browser](./Home#浏览器版本) 版本中可用。  

## AST

<details>
	<summary>展开</summary>

JSON 格式的 AST。

**property**: `range` 起始和结束位置  
**type**: `[number, number]`  

**property**: `type` 节点类型，文本节点无此属性  
**type**: `string | undefined`  

**property**: `name` 节点名，如果存在  
**type**: `string | undefined`  

**property**: `childNodes` 子节点数组，文本节点无此属性  
**type**: `this[] | undefined`  

**property**: `data` 文本节点内容  
**type**: `string | undefined`  

</details>

## ExtendedAST

<details>
	<summary>🌐 展开</summary>

可遍历的 AST。继承了 [AST](#ast) 的全部属性。

**property**: `parentNode` 父节点  
**type**: `this | undefined`  

**property**: `nextSibling` 后一个兄弟节点  
**type**: `this | undefined`  

**property**: `previousSibling` 前一个兄弟节点  
**type**: `this | undefined`  

**property**: `firstChild` 第一个子节点  
**type**: `this | undefined`  

**property**: `lastChild` 最后一个子节点  
**type**: `this | undefined`  

**property**: `length` 子节点数或文本节点的文本长度  
**type**: `number`  

**method**: `getRootNode` 获取根节点  
**returns**: `this`  

**method**: `is` 判断节点类型  
**param**: `string` 节点类型  
**returns**: `boolean`  

**method**: `closest` 搜索最近的符合选择器的祖先节点  
**param**: `string` 选择器  
**returns**: `this | undefined`  

**method**: `querySelector` 搜索第一个的符合选择器的后代节点  
**param**: `string` 选择器  
**returns**: `this | undefined`  

**method**: `querySelectorAll` 搜索全部符合选择器的后代节点  
**param**: `string` 选择器  
**returns**: `this[]`  

</details>

## Config

<details>
	<summary>✅ 展开</summary>

解析设置。

**property**: `ext` 扩展标签名  
**type**: `string[]`  

**property**: `html` HTML 标签名  
**type**: `[string[], string[], string[]]`  

**property**: `namespaces` 命名空间名  
**type**: `Record<string, string>`  

**property**: `nsid` 命名空间编号  
**type**: `Record<string, number>`  

**property**: `variable` 变量名  
**type**: `string[]`  

**property**: `functionHook` 解析器函数名  
**type**: `string[]`  

**property**: `parserFunction` 变量或解析器函数  
**type**: `[Record<string, string>, Record<string, string>, string[], string[]]`  

**property**: `doubleUnderscore` 状态开关  
**type**: `[string[], string[], Record<string, string>?, Record<string, string>?]`  

**property**: `protocol` 外部链接协议  
**type**: `string`  

**property**: `interwiki` 跨维基前缀  
**type**: `string[]`  

**property**: `img` 图片参数  
**type**: `Record<string, string>`  

**property**: `redirection` 重定向魔术字  
**type**: `string[]`  

**property**: `variants` 语言变体  
**type**: `string[]`  

**property**: `articlePath` [`$wgArticlePath`](https://www.mediawiki.org/wiki/Manual:$wgArticlePath)，可选  
**type**: `string`  

**property**: `capitalLinks` [`$wgCapitalLinks`](https://www.mediawiki.org/wiki/Manual:$wgCapitalLinks)，可选  
**type**: `boolean`  

**property**: `server` [`$wgServer`](https://www.mediawiki.org/wiki/Manual:$wgServer)，可选  
**type**: `string`  

**property**: `conversionTable` 单向转换表，可选  
**type**: `[string, string][]`  

**property**: `redirects` 重定向，可选  
**type**: `[string, string][]`  

</details>

## Frame

<details>
	<summary>展开</summary>

*加入的版本：1.22.0*

一个用于 `#invoke` 解析器函数的基本的 JSON [frame 对象](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#frame-object)。

**property**: `args` 传递给模块的参数  
**type**: `Record<string, string>`  

**property**: `parent` 父 frame，如果有的话  
**type**: `Frame | undefined`  

**property**: `title` 模块名  
**type**: `string`  

</details>

## LintConfig

<details>
	<summary>展开</summary>

*加入的版本：1.25.1*

用于语法检查设置的 JSON 对象。

**property**: [`rules`](./Rules#rule-configuration) 规则设置  
**type**: `Record<LintError.Rule, unknown>`  

**property**: [`computeEditInfo`](./Rules#computeeditinfo) 是否计算各语法错误的快速修复建议，默认为 `true`  
**type**: `boolean`  

**property**: [`fix`](./Rules#fix) 是否计算修复全文所有错误的建议，默认为 `true`  
**type**: `boolean`  

**property**: [`ignoreDisables`](./Rules#ignoredisables) 是否忽略[内联配置](./Rules#inline-configuration)注释，默认为 `false`  
**type**: `boolean`  

</details>

## LintError

<details>
	<summary>✅ 展开</summary>

语法错误。

**property**: `rule` 规则名  
**type**: `LintError.Rule`  

**property**: `message` 错误类型  
**type**: `string`  

**property**: `severity` 错误等级  
**type**: `'error' | 'warning'`  

**property**: `startIndex` 起始位置  
**type**: `number`  

**property**: `endIndex` 结束位置  
**type**: `number`  

**property**: `startLine` 起始行  
**type**: `number`  

**property**: `endLine` 结束行  
**type**: `number`  

**property**: `startCol` 起始列  
**type**: `number`  

**property**: `endCol` 结束列  
**type**: `number`  

**property**: `fix` 自动修复，可选  
**type**: [`LintError.Fix`](#linterrorfix)  

**property**: `suggestions` 修复建议，可选  
**type**: [`LintError.Fix[]`](#linterrorfix)  

</details>

## LintError.Fix

<details>
	<summary>✅ 展开</summary>

语法错误的修复建议。

**property**: `range` 起始和结束位置  
**type**: `[number, number]`  

**property**: `text` 替换文本  
**type**: `string`  

**property**: `desc` 描述  
**type**: `string`  

</details>
