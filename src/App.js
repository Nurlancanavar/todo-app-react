import { useState } from 'react'
import AddTodo from './components/AddTodo.js'
import TodoList from './components/TodoList.js'
import './App.css'

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Build Todo App", completed: true }
  ])

  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }])
  }

  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 py Medicare-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-6xl font-bold text-white text-center my-12 drop-shadow-2xl">
          My Todo List
        </h1>

        <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
          <AddTodo addTodo={addTodo} />
          <TodoList
            todos={todos}
            toggleComplete={toggleComplete}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
          />
        </div>

        <p className="text-center text-white text-xl mt-8 font-medium">
          {todos.filter(t => !t.completed).length} task{todos.filter(t => !t.completed).length !== 1 && 's'} remaining
        </p>
      </div>
    </div>
  )
}

export default App