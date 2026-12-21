import TaskItem from './TaskItem.jsx';

function TaskList({ tasks, filter, onToggle, onDelete, onEdit }) {
  if (tasks.length === 0) {
    const messages = {
      all: 'No tasks yet. Add your first task above.',
      pending: 'No pending tasks. You are all caught up!',
      completed: 'No completed tasks yet.',
    };

    return <p className="empty-state">{messages[filter]}</p>;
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

export default TaskList;
