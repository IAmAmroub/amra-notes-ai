import { useState,useEffect,useRef } from 'react';
import { X } from 'lucide-react';
import Button from './Button';
import { useNotes } from '../NotesContext';
export default function NoteEditor({note,onClose}){
 const {saveNote}=useNotes();const [draft,setDraft]=useState(note||{title:'',body:'',folder:'',favorite:false});const dialog=useRef(null);
 useEffect(()=>{dialog.current?.showModal()},[]);
 function update(e){setDraft(d=>({...d,[e.target.name]:e.target.value}));}
 return <dialog ref={dialog} aria-labelledby="note-editor-title" onCancel={onClose} className="glass fixed inset-0 m-auto max-h-[90vh] w-[92%] max-w-xl overflow-auto p-6 text-ink backdrop:bg-black/25"><div className="mb-5 flex items-center justify-between"><h2 id="note-editor-title" className="text-xl font-semibold">{note?'Edit note':'New note'}</h2><button aria-label="Close editor" onClick={onClose}><X/></button></div><form className="space-y-4" onSubmit={e=>{e.preventDefault();if(!draft.title.trim())return;saveNote({...draft,title:draft.title.trim(),folder:draft.folder.trim()||'Unsorted'});onClose()}}><label className="block text-sm">Title<input autoFocus required name="title" value={draft.title} onChange={update} className="field mt-1"/></label><label className="block text-sm">Folder<input name="folder" value={draft.folder} onChange={update} className="field mt-1" placeholder="Personal"/></label><label className="block text-sm">Content<textarea name="body" value={draft.body} onChange={update} className="field mt-1 min-h-48"/></label><div className="flex justify-end gap-2"><Button type="button" onClick={onClose}>Cancel</Button><Button primary type="submit">Save note</Button></div></form></dialog>
}
