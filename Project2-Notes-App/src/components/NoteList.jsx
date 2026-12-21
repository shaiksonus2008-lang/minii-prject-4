import NoteCard from './NoteCard.jsx';

function NoteList({ notes, hasFilters, onEdit, onDelete }) {
  if (notes.length === 0) {
    return (
      <p className="empty-state">
        {hasFilters
          ? 'No notes match your search or category filter.'
          : 'No notes yet. Create your first note above.'}
      </p>
    );
  }

  return (
    <div className="note-grid">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default NoteList;
