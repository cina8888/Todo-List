import { useState } from 'react';
import { useEffect } from 'react';
import { TodoItem } from './components/TodoItem.jsx';

import './App.css'


function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [todos, setTodos] = useState([]);
  const [isError, setError] = useState(false); 
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("All");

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

  function visibleTodos() {
    let visible = todos;
    if (filter === "Pending") {
      visible = todos.filter((i) => i.completed === false);
    } else if (filter === "Done") {
      visible = todos.filter((i) => i.completed === true);
    }
    return visible;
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
      
      <button onClick={() => setFilter("All")}>Tất Cả</button>
      <button onClick={() => setFilter("Pending")}>Chưa Xong</button>
      <button onClick={() => setFilter("Done")}>Đã Xong</button>
    
      <ul>
        {
          visibleTodos().map((i) => (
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
