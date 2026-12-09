export function computeTodoMetrics(todos) {
  const total = todos.length
  let completed = 0
  for (const todo of todos) {
    if (todo.done === true) completed += 1
  }

  return {
    total,
    completed,
    remaining: total - completed,
    percentDone: total === 0 ? 0 : Math.round((completed / total) * 100),
  }
}

export function searchTodos(todos, keyword) {
  const query = keyword.trim().toLowerCase()
  if (query === '') return todos.slice()

  return todos.filter((todo) => todo.title.toLowerCase().includes(query))
}
