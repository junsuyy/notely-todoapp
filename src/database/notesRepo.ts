import { Note } from "../types/Note";
import { dbPromise } from "./db";

// getAllNotes
export const getNotes = async () => {
    const db = await dbPromise;
    const notes = await db.getAll('notes');
    return notes;
};

// Update And Save New Note
export const saveNotes = async (note: Note) => {
    const db = await dbPromise;
    const updateNote = {...note, updated_at: new Date()}
    await db.put('notes', updateNote);
    return updateNote;
}

// deleteNote
export const deleteNotes = async (id: string) => {
    const db = await dbPromise;
    await db.delete("notes", id);
}

