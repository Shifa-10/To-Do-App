// ── State ──────────────────────────────────────────────
// Load tasks from localStorage or start with an empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all"; // "all" | "pending" | "completed"

// ── DOM References ─────────────────────────────────────
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMsg = document.getElementById("emptyMsg");
const taskCount = document.getElementById("taskCount");
const filterBtns = document.querySelectorAll(".filter-btn");

// ── Persist & Render ───────────────────────────────────
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  // Filter tasks based on current filter
  const visible = tasks.filter((t) => {
    if (currentFilter === "completed") return t.completed;
    if (currentFilter === "pending") return !t.completed;
    return true;
  });

  taskList.innerHTML = "";

  visible.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item${task.completed ? " completed" : ""}`;
    li.dataset.id = task.id;

    li.innerHTML = `
      <input type="checkbox" ${task.completed ? "checked" : ""} title="Mark complete" />
      <span class="task-text" contenteditable="false">${escapeHTML(task.text)}</span>
      <div class="task-actions">
        <button class="btn-edit" title="Edit task">✏️ Edit</button>
        <button class="btn-delete" title="Delete task">🗑️ Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  // Show/hide empty message
  const totalVisible = visible.length;
  emptyMsg.classList.toggle("visible", totalVisible === 0);

  // Update counter
  const done = tasks.filter((t) => t.completed).length;
  taskCount.textContent =
    tasks.length > 0 ? `${done} / ${tasks.length} completed` : "";
}

// ── Helpers ────────────────────────────────────────────
// Prevent XSS by escaping HTML special characters
function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getTaskById(id) {
  return tasks.find((t) => t.id === id);
}

// ── Add Task ───────────────────────────────────────────
function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    taskInput.style.borderColor = "#e74c3c";
    setTimeout(() => (taskInput.style.borderColor = ""), 1000);
    return;
  }

  tasks.push({ id: Date.now(), text, completed: false });
  taskInput.value = "";
  taskInput.focus();
  save();
  render();
}

// ── Toggle Complete ────────────────────────────────────
function toggleTask(id) {
  const task = getTaskById(id);
  if (task) task.completed = !task.completed;
  save();
  render();
}

// ── Delete Task ────────────────────────────────────────
function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  save();
  render();
}

// ── Edit Task ──────────────────────────────────────────
function startEdit(id, li) {
  const span = li.querySelector(".task-text");
  const editBtn = li.querySelector(".btn-edit");

  span.contentEditable = "true";
  span.classList.add("editing");
  span.focus();

  // Move cursor to end
  const range = document.createRange();
  range.selectNodeContents(span);
  range.collapse(false);
  window.getSelection().removeAllRanges();
  window.getSelection().addRange(range);

  editBtn.textContent = "💾 Save";
  editBtn.dataset.mode = "save";
}

function saveEdit(id, li) {
  const span = li.querySelector(".task-text");
  const editBtn = li.querySelector(".btn-edit");
  const newText = span.textContent.trim();

  if (!newText) return; // Don't save empty text

  const task = getTaskById(id);
  if (task) task.text = newText;

  span.contentEditable = "false";
  span.classList.remove("editing");
  editBtn.textContent = "✏️ Edit";
  editBtn.dataset.mode = "";

  save();
  render();
}

// ── Event Delegation on Task List ─────────────────────
taskList.addEventListener("click", (e) => {
  const li = e.target.closest(".task-item");
  if (!li) return;
  const id = Number(li.dataset.id);

  if (e.target.matches("input[type='checkbox']")) {
    toggleTask(id);
  } else if (e.target.matches(".btn-delete")) {
    deleteTask(id);
  } else if (e.target.matches(".btn-edit")) {
    if (e.target.dataset.mode === "save") {
      saveEdit(id, li);
    } else {
      startEdit(id, li);
    }
  }
});

// Save on Enter key while editing a task
taskList.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.classList.contains("task-text")) {
    e.preventDefault();
    const li = e.target.closest(".task-item");
    const id = Number(li.dataset.id);
    saveEdit(id, li);
  }
});

// ── Add Button & Enter Key ─────────────────────────────
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

// ── Filter Buttons ─────────────────────────────────────
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    render();
  });
});

// ── Initial Render ─────────────────────────────────────
render();
