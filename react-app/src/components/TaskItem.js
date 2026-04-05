// TaskItem.js — Single task row with toggle, edit, delete
import { useState } from "react";

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);

  function handleSave() {
    if (!draft.trim()) return;
    onEdit(task.id, draft.trim());
    setEditing(false);
  }

  return (
    <li className={`task-item${task.completed ? " completed" : ""}`}>
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        title="Mark complete"
      />

      {/* Text or Edit Input */}
      {editing ? (
        <input
          className="task-text editing"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave();
            if (e.key === "Escape") setEditing(false);
          }}
        />
      ) : (
        <span className="task-text">{task.text}</span>
      )}

      {/* Action Buttons */}
      <div className="task-actions">
        {editing ? (
          <button className="btn-edit" onClick={handleSave}>
            💾 Save
          </button>
        ) : (
          <button className="btn-edit" onClick={() => setEditing(true)}>
            ✏️ Edit
          </button>
        )}
        <button className="btn-delete" onClick={() => onDelete(task.id)}>
          🗑️ Delete
        </button>
      </div>
    </li>
  );
}
