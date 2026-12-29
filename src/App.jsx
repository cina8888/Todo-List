import { Routes, Route, Link } from "react-router";
import { TodoPage } from "./pages/TodoPage";
import { AboutPage } from "./pages/AboutPage";
import './App.css'

function App() {
  return (
    <>
      <nav>
        <Link to="/">Trang Chủ</Link>
        <Link to="/gioi-thieu">About</Link>
        <Link to="/todo">Todo</Link>
      </nav>
      <Routes>
        <Route path="/gioi-thieu" element={<AboutPage />} />
        <Route path="/todo" element={<TodoPage />} />
      </Routes>
    </>
  );
}

export default App