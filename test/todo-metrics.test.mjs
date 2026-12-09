import assert from 'node:assert/strict'
import { test } from 'node:test'
import { computeTodoMetrics, searchTodos } from '../src/todo-metrics.js'

test('computeTodoMetrics 对空列表返回零值', () => {
  assert.deepEqual(computeTodoMetrics([]), {
    total: 0,
    completed: 0,
    remaining: 0,
    percentDone: 0,
  })
})

test('computeTodoMetrics 对部分完成的事项四舍五入', () => {
  const todos = [
    { title: 'Write notes', done: true },
    { title: 'Read notes', done: true },
    { title: 'Send report', done: false },
  ]

  assert.deepEqual(computeTodoMetrics(todos), {
    total: 3,
    completed: 2,
    remaining: 1,
    percentDone: 67,
  })
})

test('searchTodos 对空白关键词返回浅拷贝', () => {
  const todo = { title: 'Write notes', done: true }
  const todos = [todo]

  for (const keyword of ['', ' \t\n']) {
    const result = searchTodos(todos, keyword)
    assert.notStrictEqual(result, todos)
    assert.deepEqual(result, todos)
    assert.strictEqual(result[0], todo)
  }
})

test('searchTodos 按标题子串匹配并忽略大小写和关键词首尾空格', () => {
  const write = { title: 'Write Notes', done: true }
  const send = { title: 'Send report', done: false }
  const read = { title: 'Read NOTES', done: false }
  const todos = [write, send, read]

  assert.deepEqual(searchTodos(todos, ' nOtEs '), [write, read])
  assert.deepEqual(searchTodos(todos, 'missing'), [])
  assert.deepEqual(todos, [write, send, read])
})
