import TaskItem from './TaskItem';

export default function TaskList({ tasks, onToggle, onDelete, onEdit, filter }) {
  if (tasks.length === 0) {
    const messages = {
      all: 'No tasks yet. Add one above!',
      completed: 'No completed tasks.',
      incomplete: 'All tasks are done!',
    };
    return <p className="empty-state">{messages[filter] || 'No tasks found.'}</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
