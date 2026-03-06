"use client"
import { useEffect, useState } from "react"

interface DataItem {
  id: number
}

const useFetch = <T extends DataItem>(url: string) => {
  const [data, setData] = useState<T[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(url)
        const result = await res.json()
        setData(result)
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }

    fetchData()
  }, [url])

  return data
}

interface Todo {
  id: number
  title: string
}

export default function Page() {
  const apiTodos = useFetch<Todo>(
    "https://jsonplaceholder.typicode.com/todos"
  )

  const [todos, setTodos] = useState<Todo[]>([])
  const [newTodo, setNewTodo] = useState("")

  useEffect(() => {
    setTodos(apiTodos.slice(0, 10))
  }, [apiTodos])

  const addTodo = () => {
    if (!newTodo.trim()) return

    setTodos(prev => [
      ...prev,
      { id: Date.now(), title: newTodo }
    ])

    setNewTodo("")
  }

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
        padding: "30px",
        width: "420px",
        margin: "60px auto",
        fontFamily: "Arial",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
      }}
    >

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <div
          style={{
            backgroundColor: "#ffe4ec",
            padding: "10px",
            flex: 1,
            textAlign: "center",
            fontWeight: "bold",
            borderRadius: "8px",
            color: "#c2185b"
          }}
        >
          Todo List
        </div>

        <button
          onClick={addTodo}
          style={{
            backgroundColor: "#ff4d88",
            color: "white",
            border: "none",
            padding: "10px 15px",
            cursor: "pointer",
            fontWeight: "bold",
            borderRadius: "8px",
            transition: "0.3s"
          }}
        >
          Add
        </button>
      </div>

      <input
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Add new todo..."
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "none",
          outline: "none",
          fontSize: "14px",
          backgroundColor: "#fff0f5"
        }}
      />

      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "15px",
          borderRadius: "10px",
          maxHeight: "250px",
          overflowY: "auto"
        }}
      >
        <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
          {todos.map(todo => (
            <li
              key={todo.id}
              style={{
                marginBottom: "8px",
                color: "#444",
                fontSize: "14px"
              }}
            >
              {todo.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}