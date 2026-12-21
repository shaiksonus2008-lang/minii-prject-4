import { useEffect, useState } from 'react';

const EMPTY_FORM = { title: '', content: '', category: '' };

function NoteForm({ editingNote, onSave, onCancel }) {
  const [formData, setFormData] = useState(EMPTY_FORM);

  useEffect(() => {
    setFormData(
      editingNote
        ? {
            title: editingNote.title,
            content: editingNote.content,
            category: editingNote.category,
          }
        : EMPTY_FORM,
    );
  }, [editingNote]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const title = formData.title.trim();
    const content = formData.content.trim();
    if (!title || !content) return;

    onSave({
      title,
      content,
      category: formData.category.trim() || 'General',
    });
    setFormData(EMPTY_FORM);
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <h2>{editingNote ? 'Edit note' : 'Create a note'}</h2>
        {editingNote && (
          <button type="button" className="text-button" onClick={onCancel}>
            Cancel edit
          </button>
        )}
      </div>
      <input
        name="title"
        type="text"
        value={formData.title}
        onChange={handleChange}
        placeholder="Note title"
        maxLength={80}
        required
      />
      <textarea
        name="content"
        value={formData.content}
        onChange={handleChange}
        placeholder="Write your note..."
        rows={5}
        maxLength={2000}
        required
      />
      <div className="form-footer">
        <input
          name="category"
          type="text"
          value={formData.category}
          onChange={handleChange}
          placeholder="Category (optional)"
          maxLength={30}
        />
        <button type="submit">{editingNote ? 'Save changes' : 'Add note'}</button>
      </div>
    </form>
  );
}

export default NoteForm;
