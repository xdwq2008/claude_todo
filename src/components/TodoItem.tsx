import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { Todo } from '../types';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    const trimmed = editText.trim();
    if (!trimmed) return;
    onEdit(todo.id, trimmed);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  };

  if (isEditing) {
    return (
      <li className="todo-item">
        <input
          className="todo-input todo-edit-input"
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
        <div className="todo-actions">
          <button className="btn btn-primary btn-sm" onClick={handleSave}>
            保存
          </button>
          <button className="btn btn-ghost btn-sm" onClick={handleCancel}>
            取消
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span className="todo-text">{todo.text}</span>
      <div className="todo-actions">
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => setIsEditing(true)}
          disabled={todo.completed}
        >
          编辑
        </button>
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(todo.id)}
        >
          删除
        </button>
      </div>
    </li>
  );
}
