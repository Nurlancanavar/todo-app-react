import { useState } from 'react'

export default function TodoItem({ todo, toggleComplete, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleSave = () => {
    if (editText.trim()) {
      editTodo(todo.id, editText.trim())
      setIsEditing(false)
    }
  }

  return (
    <li className="group bg-gray-50 rounded-2xl p-5 flex items-center gap-4 hover:bg-gray-100 transition-all shadow-sm">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id)}
        className="w-7 h-7 text-purple-600 rounded focus:ring-purple-500 cursor-pointer"
      />

      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          className="flex-1 px-4 py-2 border-2 border-purple-400 rounded-lg focus:outline-none"
          autoFocus
        />
      ) : (
        <span
          onDoubleClick={() => setIsEditing(true)}
          className={`flex-1 text-lg cursor-pointer transition-all ${
            todo.completed ? 'line-through text-gray-500' : 'text-gray-800 font-medium'
          }`}
        >
          {todo.text}
        </span>
      )}

      <button
        onClick={() => deleteTodo(todo.id)}
        className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 font-bold transition"
      >
        DELETE
      </button>
    </li>
  )
}