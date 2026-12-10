import { useState, useMemo } from 'react';
import {
  NavLink,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom';
import {
  NotebookPen,
  Notebook,
  Star,
  Folder,
  Plus,
  Search,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { useNotes } from './NotesContext';
import GlassCard from './components/GlassCard';
import Button from './components/Button';
import NoteCard from './components/NoteCard';
import NoteEditor from './components/NoteEditor';
function Library({ favorites = false, onEdit }) {
  const { notes } = useNotes();
  const [query, setQuery] = useState('');
  const [folder, setFolder] = useState('');
  const folders = [...new Set(notes.map((n) => n.folder))];
  const filtered = useMemo(
    () =>
      notes.filter(
        (n) =>
          (!favorites || n.favorite) &&
          (!folder || n.folder === folder) &&
          [n.title, n.body, n.folder]
            .join(' ')
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [notes, query, folder, favorites],
  );
  return (
    <section className='space-y-5'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <h1 className='text-2xl font-semibold'>
          {favorites ? 'Favorites' : 'All notes'}
        </h1>
        <Button primary onClick={() => onEdit(null)}>
          <Plus size={16} /> New note
        </Button>
      </div>
      <div className='flex flex-col gap-3 sm:flex-row'>
        <label className='relative flex-1'>
          <Search
            size={17}
            className='absolute left-3 top-3 text-neutral-500'
          />
          <input
            aria-label='Search notes'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Search notes...'
            className='field pl-10'
          />
        </label>
        <select
          aria-label='Filter by folder'
          className='field sm:w-48'
          value={folder}
          onChange={(e) => setFolder(e.target.value)}
        >
          <option value=''>All folders</option>
          {folders.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </div>
      <NoteGrid notes={filtered} onEdit={onEdit} />
    </section>
  );
}
function NoteGrid({ notes, onEdit }) {
  return notes.length ? (
    <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
      {notes.map((n) => (
        <NoteCard key={n.id} note={n} onEdit={onEdit} />
      ))}
    </div>
  ) : (
    <GlassCard>
      <p className='text-neutral-500'>
        No matching notes. Create a note or change your filters.
      </p>
    </GlassCard>
  );
}
function Overview({ onEdit }) {
  const { notes } = useNotes();
  const navigate = useNavigate();
  const stats = [
    ['Total notes', notes.length, Notebook],
    ['Favorites', notes.filter((n) => n.favorite).length, Star],
    ['Folders', new Set(notes.map((n) => n.folder)).size, Folder],
  ];
  return (
    <div className='space-y-10'>
      <GlassCard className='sm:p-10'>
        <div className='mb-4 flex items-center gap-2 text-xs tracking-[.25em] text-neutral-500'>
          <Sparkles size={15} /> YOUR PERSONAL WORKSPACE
        </div>
        <h1 className='max-w-4xl text-3xl font-semibold tracking-tight sm:text-5xl'>
          Your thoughts, beautifully organized.
        </h1>
        <p className='mt-4 max-w-2xl leading-relaxed text-neutral-500'>
          Capture ideas, organize your knowledge, and make space for your next
          big thought.
        </p>
        <div className='mt-6 flex flex-wrap gap-3'>
          <Button primary onClick={() => onEdit(null)}>
            <Plus size={16} />
            New note
          </Button>
          <Button onClick={() => navigate('/notes')}>
            Explore notes
            <ArrowUpRight size={15} />
          </Button>
        </div>
      </GlassCard>
      <div className='grid gap-6 sm:grid-cols-3'>
        {stats.map(([label, value, Icon]) => (
          <GlassCard key={label}>
            <div className='flex justify-between text-sm text-neutral-500'>
              {label}
              <Icon size={18} />
            </div>
            <div className='mt-3 text-3xl font-semibold tabular-nums'>
              {value}
            </div>
          </GlassCard>
        ))}
      </div>
      <section className='space-y-5'>
        <div className='flex items-center justify-between'>
          <h2 className='text-xl font-semibold'>Recent notes</h2>
          <NavLink
            to='/notes'
            className='text-sm text-neutral-500 hover:underline'
          >
            View all
          </NavLink>
        </div>
        <NoteGrid
          notes={[...notes]
            .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
            .slice(0, 6)}
          onEdit={onEdit}
        />
      </section>
    </div>
  );
}
export default function App() {
  const [editor, setEditor] = useState(undefined);
  const { storageError } = useNotes();
  return (
    <div className='flex min-h-screen flex-col'>
      <header className='mx-auto w-full max-w-6xl px-4 pt-4'>
        <nav className='glass flex flex-wrap items-center justify-between gap-4 px-5 py-4'>
          <NavLink to='/' className='flex items-center gap-2 font-semibold'>
            <NotebookPen size={20} /> AMRA Notes AI
          </NavLink>
          <div className='flex flex-wrap items-center gap-5 text-sm'>
            {[
              ['/', 'Overview'],
              ['/notes', 'Notes'],
              ['/favorites', 'Favorites'],
            ].map(([path, label]) => (
              <NavLink
                end={path === '/'}
                key={path}
                to={path}
                className={({ isActive }) =>
                  isActive
                    ? 'font-semibold text-ink'
                    : 'text-neutral-500 hover:text-ink'
                }
              >
                {label}
              </NavLink>
            ))}
            <NavLink to='/notes' aria-label='Search notes'>
              <Search size={18} />
            </NavLink>
          </div>
        </nav>
      </header>
      <main className='mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:py-10'>
        {storageError && (
          <p role='alert' className='mb-4 rounded-lg border p-3'>
            Local storage is unavailable. Changes may be lost when you close
            this page.
          </p>
        )}
        <Routes>
          <Route path='/' element={<Overview onEdit={setEditor} />} />
          <Route
            path='/notes'
            element={<Library key='all' onEdit={setEditor} />}
          />
          <Route
            path='/favorites'
            element={<Library key='favorites' favorites onEdit={setEditor} />}
          />
          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
      </main>
      <footer className='border-t border-neutral-200'>
        <div className='mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-6 text-xs text-neutral-500'>
          <span>© 2026 AMRA Notes AI</span>
          <span>Your personal workspace</span>
        </div>
      </footer>
      {editor !== undefined && (
        <NoteEditor note={editor} onClose={() => setEditor(undefined)} />
      )}
    </div>
  );
}
