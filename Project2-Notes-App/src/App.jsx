import { useEffect, useMemo, useState } from 'react';
import NoteForm from './components/NoteForm.jsx';
import NoteList from './components/NoteList.jsx';
import SearchBar from './components/SearchBar.jsx';

const STORAGE_KEY = 'my-notes-app.notes';

function loadNotes() {
  try {
    const savedNotes = localStorage.getItem(STORAGE_KEY);
    if (!savedNotes) return [];

    const parsedNotes = JSON.parse(savedNotes);
    if (!Array.isArray(parsedNotes)) {
      throw new TypeError('Saved notes are not an array');
    }
    return parsedNotes;
  } catch (error) {
    console.error('Unable to load saved notes:', error);
    return [];
  }
}

function App() {
  const [notes, setNotes] = useState(loadNotes);
  const [editingNote, setEditingNote] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (error) {
      console.error('Unable to save notes:', error);
    }
  }, [notes]);

  const categories = useMemo(
    () =>
      [...new Set(notes.map((note) => note.category).filter(Boolean))].sort(),
    [notes],
  );

  const visibleNotes = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return notes.filter((note) => {
      const matchesSearch =
        !query ||
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query);
      const matchesCategory =
        categoryFilter === 'all' || note.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [notes, searchTerm, categoryFilter]);

  const saveNote = ({ title, content, category }) => {
    const now = new Date().toISOString();

    if (editingNote) {
      setNotes((currentNotes) =>
        currentNotes.map((note) =>
          note.id === editingNote.id
            ? {
                ...note,
                title,
                content,
                category,
                updatedAt: now,
              }
            : note,
        ),
      );
      setEditingNote(null);
      return;
    }

    setNotes((currentNotes) => [
      {
        id: crypto.randomUUID(),
        title,
        content,
        category,
        createdAt: now,
        updatedAt: now,
      },
      ...currentNotes,
    ]);
  };

  const deleteNote = (id) => {
    setNotes((currentNotes) =>
      currentNotes.filter((note) => note.id !== id),
    );
    if (editingNote?.id === id) setEditingNote(null);
  };

  return (
    <main className="app-shell">
      <section className="app-card">
        <header className="app-header">
          <p className="eyebrow">Ideas, clearly kept</p>
          <h1>My Notes</h1>
          <p>
            Capture thoughts, organise them by category, and find them whenever
            inspiration returns.
          </p>
        </header>

        <NoteForm
          editingNote={editingNote}
          onSave={saveNote}
          onCancel={() => setEditingNote(null)}
        />
        <SearchBar
          searchTerm={searchTerm}
          categoryFilter={categoryFilter}
          categories={categories}
          onSearchChange={setSearchTerm}
          onCategoryChange={setCategoryFilter}
        />
        <NoteList
          notes={visibleNotes}
          hasFilters={Boolean(searchTerm) || categoryFilter !== 'all'}
          onEdit={setEditingNote}
          onDelete={deleteNote}
        />
      </section>
    </main>
  );
}

export default App;
