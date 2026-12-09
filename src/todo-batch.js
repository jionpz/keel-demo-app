export function toggleAllTodos(todos, done) {
  const nextDone = Boolean(done)
  return todos.map((todo) => ({ ...todo, done: nextDone }))
}

export function clearCompletedTodos(todos) {
  return todos.filter((todo) => todo.done === false)
}

export function deduplicateTodosByTitle(todos) {
  const seenTitles = new Set()
  return todos.filter((todo) => {
    const title = todo.title.trim().toLowerCase()
    if (seenTitles.has(title)) return false
    seenTitles.add(title)
    return true
  })
}
