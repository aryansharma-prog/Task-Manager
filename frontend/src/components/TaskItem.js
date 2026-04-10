import { useState } from 'react';

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [saving, setSaving] = useState(false);
  const [editError, setEditError] = useState('');

  const handleEditSave = async () => {
    const trimmed = editValue.trim();
    if (!trimmed) {
      setEditError('Title cannot be empty');
      return;
    }
    if (trimmed === task.title) {
      setEditing(false);
      return;
    }
    setSaving(true);
    setEditError('');
    try {
      await onEdit(task.id, trimmed);
      setEditing(false);
    } catch (err) {
      setEditError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleEditSave();
    if (e.key === 'Escape') {
      setEditing(false);
      setEditValue(task.title);
      setEditError('');
    }
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id, task.completed)}
        aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
      />

      <div className="task-body">
        {editing ? (
          <>
            <input
              className={`inline-edit-input ${editError ? 'input-error' : ''}`}
              value={editValue}
              onChange={(e) => {
                setEditValue(e.target.value);
                if (editError) setEditError('');
              }}
              onKeyDown={handleKeyDown}
              autoFocus
              maxLength={200}
              disabled={saving}
            />
            {editError && <p className="field-error">{editError}</p>}
          </>
        ) : (
          <span className="task-title">{task.title}</span>
        )}
        <span className="task-date">
          {new Date(task.createdAt).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })}
        </span>
      </div>

      <div className="task-actions">
        {editing ? (
          <>
            <button
              className="btn-action btn-save"
              onClick={handleEditSave}
              disabled={saving}
              title="Save"
            >
              {saving ? '...' : '✓'}
            </button>
            <button
              className="btn-action btn-cancel"
              onClick={() => {
                setEditing(false);
                setEditValue(task.title);
                setEditError('');
              }}
              title="Cancel"
            >
              ✕
            </button>
          </>
        ) : (
          <button
            className="btn-action btn-edit"
            onClick={() => setEditing(true)}
            title="Edit task"
            disabled={task.completed}
          >
            ✎
          </button>
        )}
        <button
          className="btn-action btn-delete"
          onClick={() => onDelete(task.id)}
          title="Delete task"
        >
          🗑
        </button>
      </div>
    </li>
  );
}
