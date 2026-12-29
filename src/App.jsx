import { useState } from 'react';
import { useEffect } from 'react';
import { TodoItem } from './components/TodoItem.jsx';

import './App.css'


function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [todos, setTodos] = useState([]);
  const [isError, setError] = useState(false); 
  const [title, setTitle] = useState("");

  useEffect(() =>{
    async function fetchdata() {
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/todos?_limit=5`);
        if (!res.ok) {
          throw new Error(`Response status: ${res.status}`)
        }
        const todosList = await res.json();
        setTodos(todosList);
      } catch (err) {
        setError(true)
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchdata();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();              // chặn trang tự động tải lại
    if (title.trim() === "") return; //rỗng thì dừng
    setTodos([...todos, {id: Date.now(), title: title.trim(), completed: false}]);
    setTitle("");
  }

  function handleToggle(id) {
    setTodos(todos.map((i) => i.id === id ? {...i, completed: !i.completed} : i))
  } 

  function handleDelete(id) {
    setTodos(todos.filter((i) => i.id !== id))
  }

  if (isLoading) return "Đang tải...";
  if (isError) return "Có lỗi xảy ra!";

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit">Thêm</button>
      </form>
      
      <ul>
        {
          todos.map((i) => (
            <TodoItem 
              key={i.id} 
              title={i.title} 
              completed={i.completed} 
              onToggle={() => handleToggle(i.id)} 
              onDelete={() => {handleDelete(i.id)}}/>
          ))
        }
      </ul>
    </>
  );
}

export default App
