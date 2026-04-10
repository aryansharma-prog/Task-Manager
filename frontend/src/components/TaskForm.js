import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [inputError, setInputError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();

    if (!trimmed) {
      setInputError('Task title cannot be empty');
      return;
    }

    setSubmitting(true);
    setInputError('');
    try {
      await onAdd(trimmed);
      setTitle('');
    } catch (err) {
      setInputError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="input-row">
        <input
          type="text"
          className={`task-input ${inputError ? 'input-error' : ''}`}
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (inputError) setInputError('');
          }}
          disabled={submitting}
          maxLength={200}
        />
        <button type="submit" className="btn-add" disabled={submitting}>
          {submitting ? 'Adding...' : 'Add Task'}
        </button>
      </div>
      {inputError && <p className="field-error">{inputError}</p>}
    </form>
  );
}
