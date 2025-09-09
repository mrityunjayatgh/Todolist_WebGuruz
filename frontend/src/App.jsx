import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);
  const [message, setMessage] = useState("");
  const [showAll, setShowAll] = useState(false);

  // Fetch todos
  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:5000/todos");
    setTodos(res.data);
  };

  // Toggle show/hide
  const toggleShowAll = async () => {
    if (!showAll) {
      await fetchTodos();
      setShowAll(true);
    } else {
      setShowAll(false);
    }
  };

  // Add todo
  const addTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await axios.post("http://localhost:5000/todos", { title, status: "pending" });
    setTitle("");
    setMessage("✅ New task added!");
    setTimeout(() => setMessage(""), 2000);
    if (showAll) fetchTodos();
  };

  // Mark as completed
  const markCompleted = async (id) => {
    await axios.put(`http://localhost:5000/todos/${id}`, { status: "completed" });
    if (showAll) fetchTodos();
  };

  return (
    <div className="todo-container">
      <h2 className="todo-heading">Todo List</h2>

      <form onSubmit={addTodo} className="todo-form">
        <input
          type="text"
          value={title}
          placeholder="Enter todo"
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit" className="add-btn">
          Add
        </button>
      </form>

      {message && <p className="message">{message}</p>}

      <button onClick={toggleShowAll} className="toggle-btn">
        {showAll ? "Hide All Tasks" : "Show All Tasks"}
      </button>

      {showAll && (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li
              key={todo._id}
              className={`todo-item ${
                todo.status === "completed" ? "completed" : ""
              }`}
            >
              <span className="todo-title">{todo.title}</span>
              <span className="todo-status">[{todo.status}]</span>
              {todo.status === "pending" ? (
                <button
                  onClick={() => markCompleted(todo._id)}
                  className="complete-btn"
                >
                  Mark Done
                </button>
              ) : (
                <span className="done-placeholder"></span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
