import { createContext, useContext, useState, useEffect } from 'react';
const NotesContext = createContext(null);
const initial = [
  {
    id: '1',
    title: 'React learning notes',
    body: 'Practice state, effects and reusable components.',
    folder: 'Development',
    favorite: true,
  },
  {
    id: '2',
    title: 'Project ideas',
    body: 'Build a personal knowledge workspace.',
    folder: 'Ideas',
    favorite: false,
  },
  {
    id: '3',
    title: 'Weekly planning',
    body: 'Review priorities and plan the week.',
    folder: 'Personal',
    favorite: false,
  },
].map((n) => ({ ...n, updatedAt: new Date().toISOString() }));
function readNotes() {
  try {
    const value = JSON.parse(localStorage.getItem('amra-notes-v1'));
    return Array.isArray(value) ? value : initial;
  } catch {
    return initial;
  }
}
export function NotesProvider({ children }) {
  const [notes, setNotes] = useState(readNotes);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem('amra-notes-v1', JSON.stringify(notes));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [notes]);
  function saveNote(draft) {
    const note = {
      ...draft,
      id: draft.id || crypto.randomUUID(),
      updatedAt: new Date().toISOString(),
    };
    setNotes((prev) => [note, ...prev.filter((n) => n.id !== note.id)]);
  }
  function removeNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }
  function toggleFavorite(id) {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, favorite: !n.favorite } : n)),
    );
  }
  return (
    <NotesContext.Provider
      value={{ notes, saveNote, removeNote, toggleFavorite, storageError }}
    >
      {children}
    </NotesContext.Provider>
  );
}
export const useNotes = () => useContext(NotesContext);
