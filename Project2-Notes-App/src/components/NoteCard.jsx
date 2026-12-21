function formatTimestamp(timestamp) {
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(timestamp));
}

function NoteCard({ note, onEdit, onDelete }) {
  return (
    <article className="note-card">
      <div className="note-card-heading">
        <span className="category-pill">{note.category}</span>
        <div className="note-actions">
          <button type="button" onClick={() => onEdit(note)}>
            Edit
          </button>
          <button
            type="button"
            className="danger"
            onClick={() => onDelete(note.id)}
          >
            Delete
          </button>
        </div>
      </div>
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <time dateTime={note.updatedAt}>
        Updated {formatTimestamp(note.updatedAt)}
      </time>
    </article>
  );
}

export default NoteCard;
