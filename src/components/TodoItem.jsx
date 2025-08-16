import React, { useState } from "react";

function TodoItem({ todo, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleSave = () => {
    if (!newText.trim()) {
      alert("Todo cannot be empty!");
      return;
    }
    onEdit(todo.id, newText);
    setIsEditing(false);
  };

  return (
    <div className="todo-item">
      {isEditing ? (
        <>
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          <button onClick={handleSave} className="btn save-btn">
            Save
          </button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <span className="todo-text">{todo.text}</span>
          <button onClick={() => setIsEditing(true)} className="btn edit-btn">
            Edit
          </button>
          <button onClick={() => onDelete(todo.id)} className="btn delete-btn">
            Delete
          </button>
        </>
      )}
    </div>
  );
}

export default TodoItem;
