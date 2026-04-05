// App.js — Root component: manages all task state
import { useState, useEffect } from "react";
import TaskInput from "./components/TaskInput";
import TaskFilter from "./components/TaskFilter";
import TaskItem from "./components/TaskItem";
import "./App.css";

export default function App() {
  // Load tasks from localStorage on first render
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tasks")) || [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("all"); // "all" | "pending" | "completed"

  // Persist tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ── Task Operations ──────────────────────────────────
  function addTask(text) {
    setTasks((prev) => [...prev, { id: Date.now(), text, completed: false }]);
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function editTask(id, newText) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
  }

  // ── Filtered View ────────────────────────────────────
  const visible = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  const doneCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="container">
      <h1>📝 My To-Do List</h1>

      <TaskInput onAdd={addTask} />

      <TaskFilter current={filter} onChange={setFilter} />

      {/* Task counter */}
      {tasks.length > 0 && (
        <p className="task-count">
          {doneCount} / {tasks.length} completed
        </p>
      )}

      {/* Task list */}
      <ul id="taskList">
        {visible.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        ))}
      </ul>

      {/* Empty state */}
      {visible.length === 0 && (
        <p className="empty-msg visible">No tasks yet. Add one above!</p>
      )}
    </div>
  );
}
