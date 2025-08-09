import axios from 'axios'
import { useEffect, useState } from 'react'
import './App.css'

function App() { 
  const [inputText, setInputText] = useState('')
  const [todos, setTodos] = useState([])

  // useEffect(() => {
  //   fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
  //       .then((res) => res.json())
  //       .then((res) => setTodos(res))
  // }, [])
  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then((res) => setTodos(res.data))
  }, [])

  // const add = () => {
  //   fetch('https://jsonplaceholder.typicode.com/todos', {
  //     method: 'POST',
  //     headers: {
  //       'content-type': 'application/json'
  //     },
  //     body: JSON.stringify({ title: inputText, completed: false})
  //   }).then((res) => res.json())
  //     .then((res) => setTodos([res, ...todos]))
  // }
    const add = () => {
    axios.post('https://jsonplaceholder.typicode.com/todos', { title: inputText, completed: false})
      .then((res) => setTodos([res.data, ...todos]))
  }

  // const clear = (id) => {
  //     fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
  //       method: 'DELETE',

  //     })
  //     setTodos(todos.filter((todo) => todo.id !== id))
  // }

  const clear = (id) => {
    axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then(() => {
        setTodos(todos.filter((todo) => todo.id !== id))
      })
      .catch(err => console.error(err))
  }

  // const change = (id) => {
  //   setTodos(todos.map((todo) => todo.id === id ? 
  //     { ...todo, completed: true } : todo))

  //   fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
  //     method: 'PATCH',
  //     headers: {
  //       "Content-Type": "application/json"
  //     },
  //     body: JSON.stringify({completed: true})
  //   }).then((res) => res.json())
  //     .then((res) => console.log(res))
  // }
    const change = (id) => {
  setTodos(todos.map((todo) => todo.id === id ? 
      { ...todo, completed: true } : todo))

    axios.patch(`https://jsonplaceholder.typicode.com/todos/${id}`, { completed: true })
      .then((res) => console.log(res.data))
  }

  return (
    <>
      <h1>Todo</h1>
      <input value={inputText} onChange={(event) => setInputText(event.target.value)}/>
      <button onClick={add}>Add</button>
      <ul>
        {
          todos.map((todo) => (
          
            <li key={todo.id}>
            <input type={'checkbox'} checked={todo.completed} onChange={() => change(todo.id)}/>
            <span>{todo.title}</span>
            <button onClick={() => clear(todo.id)}>Clear</button>
            </li>
            ))
        }
      </ul>
    </>
  )
}

export default App
