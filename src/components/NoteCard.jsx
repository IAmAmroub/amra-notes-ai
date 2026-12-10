import { Star, Trash2, Pencil } from 'lucide-react';
import GlassCard from './GlassCard';
import { useNotes } from '../NotesContext';
export default function NoteCard({note,onEdit}){
 const {toggleFavorite,removeNote}=useNotes();
 return <GlassCard className="flex min-h-48 flex-col gap-3"><div className="flex items-start justify-between gap-2"><button onClick={()=>onEdit(note)} className="break-all text-left font-semibold hover:underline">{note.title}</button><button aria-label={note.favorite?'Remove favorite':'Add favorite'} aria-pressed={note.favorite} onClick={()=>toggleFavorite(note.id)}><Star size={18} fill={note.favorite?'currentColor':'none'} /></button></div><p className="line-clamp-3 whitespace-pre-wrap break-words text-sm text-neutral-500">{note.body||'Empty note'}</p><div className="mt-auto flex flex-wrap items-center gap-2 text-xs text-neutral-500"><span className="rounded-md bg-neutral-100 px-2 py-1">{note.folder||'Unsorted'}</span><span>{new Date(note.updatedAt).toLocaleDateString()}</span><div className="ml-auto flex gap-3"><button aria-label="Edit note" onClick={()=>onEdit(note)}><Pencil size={16}/></button><button aria-label="Delete note" onClick={()=>{if(window.confirm('Delete this note?'))removeNote(note.id)}}><Trash2 size={16}/></button></div></div></GlassCard>
}
