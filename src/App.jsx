import { Routes, Route, Link } from "react-router";
import { TodoPage } from "./pages/TodoPage";
import { AboutPage } from "./pages/AboutPage";
import './App.css'

function App() {
  return (
    <>
      <nav>
        <Link to="/">Todo</Link>
        <Link to="/gioi-thieu">About</Link>
      </nav>
      <Routes>
        <Route path="/gioi-thieu" element={<AboutPage />} />
        <Route path="/" element={<TodoPage />} />
      </Routes>
    </>
  );
}

export default App