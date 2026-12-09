import assert from 'node:assert/strict'
import { test } from 'node:test'
import { exportTodosCsv, parseTodosCsv } from '../src/todo-csv.js'

test('exportTodosCsv 输出固定表头，以 CRLF 分隔记录且普通标题不加引号', () => {
  const todos = [
    { id: 1, title: '写周报', done: false },
    { id: 2, title: 'Read mail', done: true },
  ]

  assert.equal(
    exportTodosCsv(todos),
    'id,title,done\r\n1,写周报,false\r\n2,Read mail,true',
  )
})

test('exportTodosCsv 对含逗号、双引号或换行的标题按 RFC 4180 包裹并转义', () => {
  const todos = [
    { id: 1, title: 'Buy milk, eggs', done: false },
    { id: 2, title: 'Say "hello"', done: true },
    { id: 3, title: 'line1\nline2', done: false },
  ]

  assert.equal(
    exportTodosCsv(todos),
    'id,title,done\r\n' +
      '1,"Buy milk, eggs",false\r\n' +
      '2,"Say ""hello""",true\r\n' +
      '3,"line1\nline2",false',
  )
})

test('普通标题与含逗号、双引号、换行的标题均能往返一致', () => {
  const todos = [
    { id: 1, title: '写周报', done: false },
    { id: 2, title: 'Read mail', done: true },
    { id: 3, title: 'Buy milk, eggs', done: false },
    { id: 4, title: 'Say "hello"', done: true },
    { id: 5, title: 'line1\nline2', done: false },
    { id: 6, title: 'comma, quote " and\r\nnewline', done: true },
    { id: 7, title: '', done: false },
  ]
  const snapshot = structuredClone(todos)

  const parsed = parseTodosCsv(exportTodosCsv(todos))

  assert.deepEqual(parsed, snapshot)
  assert.deepEqual(todos, snapshot)
})

test('空列表导出仅含表头，解析表头或空文本得到空数组', () => {
  assert.equal(exportTodosCsv([]), 'id,title,done')
  assert.deepEqual(parseTodosCsv('id,title,done'), [])
  assert.deepEqual(parseTodosCsv(''), [])
})

test('parseTodosCsv 兼容 CRLF 行分隔符并忽略空行', () => {
  const csvText = 'id,title,done\r\n1,"a,b",true\r\n\r\n2,plain,false\r\n'

  assert.deepEqual(parseTodosCsv(csvText), [
    { id: 1, title: 'a,b', done: true },
    { id: 2, title: 'plain', done: false },
  ])
})
