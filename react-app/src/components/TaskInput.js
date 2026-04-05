// TaskInput.js — Input field + Add button
import { useState } from "react";

export default function TaskInput({ onAdd }) {
  const [text, setText] = useState("");
  const [error, setError] = useState(false);

  function handleAdd() {
    if (!text.trim()) {
      setError(true);
      setTimeout(() => setError(false), 1000);
      return;
    }
    onAdd(text.trim());
    setText("");
  }

  return (
    <div className="input-section">
      <input
        type="text"
        value={text}
        maxLength={100}
        placeholder="Enter a new task..."
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        style={{ borderColor: error ? "#e74c3c" : "" }}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}
