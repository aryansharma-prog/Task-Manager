import { useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import { useTasks } from './hooks/useTasks';
import './App.css';

export default function App() {
  const {
    tasks,
    loading,
    error,
    filter,
    setFilter,
    addTask,
    toggleTask,
    editTask,
    removeTask,
  } = useTasks();

  const [actionError, setActionError] = useState('');

  const wrap = (fn) => async (...args) => {
    setActionError('');
    try {
      await fn(...args);
    } catch (err) {
      setActionError(err.message);
    }
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const incompleteCount = tasks.filter((t) => !t.completed).length;

  const counts = {
    all: tasks.length,
    completed: completedCount,
    incomplete: incompleteCount,
  };

  return (
    <div className="app-wrapper">
      <div className="app-card">
        <header className="app-header">
          <h1 className="app-title">Task Manager</h1>
          <p className="app-subtitle">
            {incompleteCount} task{incompleteCount !== 1 ? 's' : ''} remaining
          </p>
        </header>

        <TaskForm onAdd={wrap(addTask)} />

        {actionError && (
          <div className="error-banner" role="alert">
            {actionError}
          </div>
        )}

        <FilterBar current={filter} onChange={setFilter} counts={counts} />

        {loading ? (
          <div className="loading-state">
            <span className="spinner" aria-label="Loading tasks" />
            <span>Loading tasks...</span>
          </div>
        ) : error ? (
          <div className="error-banner" role="alert">
            Failed to load tasks: {error}
          </div>
        ) : (
          <TaskList
            tasks={tasks}
            filter={filter}
            onToggle={wrap(toggleTask)}
            onDelete={wrap(removeTask)}
            onEdit={wrap(editTask)}
          />
        )}
      </div>
    </div>
  );
}
