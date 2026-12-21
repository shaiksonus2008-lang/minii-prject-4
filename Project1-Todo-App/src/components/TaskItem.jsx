import { useState } from 'react';

function formatDueDate(dueDate) {
  if (!dueDate) return 'No due date';
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${dueDate}T00:00:00`));
}

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDueDate, setEditDueDate] = useState(task.dueDate ?? '');

  const saveEdit = (event) => {
    event.preventDefault();
    const cleanTitle = editTitle.trim();
    if (!cleanTitle) return;

    onEdit(task.id, { title: cleanTitle, dueDate: editDueDate });
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setEditTitle(task.title);
    setEditDueDate(task.dueDate ?? '');
    setIsEditing(false);
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <form className="edit-task-form" onSubmit={saveEdit}>
          <input
            type="text"
            value={editTitle}
            onChange={(event) => setEditTitle(event.target.value)}
            maxLength={120}
            aria-label="Edit task title"
            autoFocus
            required
          />
          <input
            type="date"
            value={editDueDate}
            onChange={(event) => setEditDueDate(event.target.value)}
            aria-label="Edit due date"
          />
          <button type="submit">Save</button>
          <button type="button" className="secondary" onClick={cancelEdit}>
            Cancel
          </button>
        </form>
      ) : (
        <>
          <button
            type="button"
            className="check-button"
            aria-label={
              task.completed ? 'Mark task as pending' : 'Mark task as completed'
            }
            onClick={() => onToggle(task.id)}
          >
            {task.completed ? '✓' : ''}
          </button>
          <div className="task-content">
            <strong>{task.title}</strong>
            <span className="task-meta">
              {formatDueDate(task.dueDate)} ·{' '}
              {task.completed ? 'Completed' : 'Pending'}
            </span>
          </div>
          <div className="task-actions">
            <button type="button" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button
              type="button"
              className="danger"
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TaskItem;
