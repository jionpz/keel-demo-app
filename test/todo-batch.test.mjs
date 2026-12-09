import assert from 'node:assert/strict'
import { test } from 'node:test'
import { clearCompletedTodos, deduplicateTodosByTitle, toggleAllTodos } from '../src/todo-batch.js'

test('toggleAllTodos 将布尔转换后的状态写入新数组且不修改入参', () => {
  const todos = [
    { id: 1, title: '写周报', done: false },
    { id: 2, title: '读邮件', done: true },
  ]
  const snapshot = structuredClone(todos)

  const completed = toggleAllTodos(todos, 'yes')
  const active = toggleAllTodos(todos, 0)

  assert.notStrictEqual(completed, todos)
  assert.notStrictEqual(active, todos)
  assert.deepEqual(completed, [
    { id: 1, title: '写周报', done: true },
    { id: 2, title: '读邮件', done: true },
  ])
  assert.deepEqual(active, [
    { id: 1, title: '写周报', done: false },
    { id: 2, title: '读邮件', done: false },
  ])
  assert.deepEqual(todos, snapshot)
})

test('clearCompletedTodos 只保留状态严格等于 false 的事项且不修改入参', () => {
  const todos = [
    { id: 1, title: '读邮件', done: true },
    { id: 2, title: '写周报', done: false },
    { id: 3, title: '更新日历', done: 0 },
    { id: 4, title: '整理笔记' },
    { id: 5, title: '准备会议', done: false },
  ]
  const snapshot = structuredClone(todos)

  assert.deepEqual(clearCompletedTodos(todos), [snapshot[1], snapshot[4]])
  assert.deepEqual(todos, snapshot)
})

test('deduplicateTodosByTitle 忽略标题首尾空白和大小写，保留首次出现且不修改入参', () => {
  const todos = [
    { id: 1, title: '  Weekly Report ', done: false },
    { id: 2, title: 'Read Mail', done: false },
    { id: 3, title: 'weekly report', done: true },
    { id: 4, title: '\tREAD MAIL\n', done: true },
    { id: 5, title: 'Weekly Report Draft', done: false },
  ]
  const snapshot = structuredClone(todos)

  assert.deepEqual(deduplicateTodosByTitle(todos), [snapshot[0], snapshot[1], snapshot[4]])
  assert.deepEqual(todos, snapshot)
})
