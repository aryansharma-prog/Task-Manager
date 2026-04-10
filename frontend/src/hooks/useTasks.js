import { useState, useEffect, useCallback } from 'react';
import { api } from '../utils/api';

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const statusParam = filter === 'all' ? undefined : filter;
      const data = await api.getTasks(statusParam);
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async (title) => {
    const task = await api.createTask(title);
    // Refetch so filter stays consistent
    await fetchTasks();
    return task;
  };

  const toggleTask = async (id, completed) => {
    const updated = await api.updateTask(id, { completed: !completed });
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    if (filter !== 'all') await fetchTasks();
  };

  const editTask = async (id, title) => {
    const updated = await api.updateTask(id, { title });
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const removeTask = async (id) => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return {
    tasks,
    loading,
    error,
    filter,
    setFilter,
    addTask,
    toggleTask,
    editTask,
    removeTask,
    refetch: fetchTasks,
  };
}
