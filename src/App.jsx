import { useState } from 'react';
import { useEffect } from 'react';
import { TodoItem } from './components/TodoItem.jsx';
import { TodoFilter } from './components/TodoFilter.jsx';
import { TodoForm } from './components/TodoForm.jsx';
import './App.css'


function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [todos, setTodos] = useState([]);
  const [isError, setError] = useState(false); 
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

  function handleAdd(title) {
    setTodos([...todos, {id: Date.now(), title: title.trim(), completed: false}]);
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
      <TodoForm onAdd={handleAdd}/>
      
      <TodoFilter onChange={setFilter}/>
    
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
