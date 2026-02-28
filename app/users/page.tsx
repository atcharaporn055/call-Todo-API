"use client"

import { useEffect, useState } from "react"

interface UserType {
  id: number
  name: string
}

interface TodoType {
  id: number
  title: string
}

const User = () => {
  const [users, setUsers] = useState<UserType[]>([])

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users")
      const data = await res.json()
      setUsers(data)
    }

    fetchUsers()
  }, [])

  return (
    <>
      <h1 style={{ color: "blue", fontWeight: "bold" }}>Fetch users</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </>
  )
}

const Todo = () => {
  const [todos, setTodos] = useState<TodoType[]>([])

  useEffect(() => {
    const fetchTodos = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/todos")
      const data = await res.json()
      setTodos(data.slice(0, 10)) 
    }

    fetchTodos()
  }, [])

  return (
    <>
      <h1 style={{ color: "blue", fontWeight: "bold" }}>Fetch todos</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </>
  )
}

export default function Page() {
  return (
    <>
      <User />
      <Todo />
    </>
  )
}