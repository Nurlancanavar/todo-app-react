import { useState } from 'react'

export default function AddTodo({ addTodo }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      addTodo(text.trim())
      setText('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="flex gap-4">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 px-6 py-4 text-lg border-2 border-gray-300 rounded-2xl focus:outline-none focus:border-purple-500 transition shadow-sm"
        />
        <button
          type="submit"
          className="px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-2xl hover:from-purple-700 hover:to-pink-700 transition transform hover:scale-105 shadow-lg"
        >
          ADD TASK
        </button>
      </div>
    </form>
  )
}