import TodoItem from './TodoItem.js'

export default function TodoList({ todos, toggleComplete, deleteTodo, editTodo }) {
  if (todos.length === 0) {
    return <p className="text-center text-gray-500 py-16 text-xl">No tasks yet! Add one above</p>
  }

  return (
    <ul className="space-y-4">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
      ))}
    </ul>
  )
}