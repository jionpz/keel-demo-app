/**
 * Todo 的 RFC 4180 CSV 纯函数序列化与反序列化。
 *
 * 零依赖、不触碰文件系统：浏览器导出下载与 `node --test` 共用同一份逻辑。
 * 表头固定为 `id,title,done`；字段只在包含逗号、双引号或换行时加双引号，
 * 内部双引号按 RFC 4180 转义为 `""`。
 */

const CSV_HEADER = 'id,title,done'
const NEEDS_QUOTING = /[",\r\n]/

/** 把任意标量转成 CSV 字段；仅在必要时加引号并转义内部双引号。 */
function formatField(value) {
  const text = String(value)
  if (!NEEDS_QUOTING.test(text)) return text
  return `"${text.replaceAll('"', '""')}"`
}

/** 把事项数组序列化为 CSV 文本（含固定表头，记录分隔符为 `\r\n`）。 */
export function exportTodosCsv(todos) {
  const lines = [CSV_HEADER]
  for (const todo of todos) {
    lines.push(
      [
        formatField(todo.id),
        formatField(todo.title ?? ''),
        todo.done === true ? 'true' : 'false',
      ].join(','),
    )
  }
  return lines.join('\r\n')
}

/**
 * 解析 `exportTodosCsv` 产出的 CSV 文本，还原为 `{ id, title, done }` 数组。
 *
 * 首行视为表头跳过；兼容 `\n`、`\r\n` 与 `\r` 行分隔符，忽略空行。
 * 引号字段内部的逗号、换行与 `""` 转义均由状态机正确处理。
 */
export function parseTodosCsv(csvText) {
  const rows = parseCsvRows(String(csvText ?? ''))
  const todos = []
  for (let i = 1; i < rows.length; i += 1) {
    const row = rows[i]
    if (row.length === 1 && row[0] === '') continue
    const [rawId, rawTitle = '', rawDone = ''] = row
    todos.push({
      id: Number(rawId),
      title: rawTitle,
      done: rawDone === 'true',
    })
  }
  return todos
}

/** 按 RFC 4180 规则把整段文本拆成「行 -> 字段」的二维数组。 */
function parseCsvRows(text) {
  const rows = []
  let row = []
  let field = ''
  let inQuotes = false
  let i = 0

  while (i < text.length) {
    const char = text[i]

    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"'
          i += 2
          continue
        }
        inQuotes = false
        i += 1
        continue
      }
      field += char
      i += 1
      continue
    }

    if (char === '"') {
      inQuotes = true
      i += 1
      continue
    }
    if (char === ',') {
      row.push(field)
      field = ''
      i += 1
      continue
    }
    if (char === '\r' || char === '\n') {
      row.push(field)
      field = ''
      rows.push(row)
      row = []
      i += char === '\r' && text[i + 1] === '\n' ? 2 : 1
      continue
    }

    field += char
    i += 1
  }

  // 收尾：文件末尾没有换行时补上最后一行；末尾换行不产生空行。
  if (field !== '' || row.length > 0) {
    row.push(field)
    rows.push(row)
  }
  return rows
}
