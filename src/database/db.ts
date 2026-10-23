import { openDB, DBSchema } from "idb";
import { Note } from "../types/Note";

// interface extends DBSShema
interface NotesDB extends DBSchema {
    notes: {
        key: string;
        value: Note;
    }
}

// dbPromise 
export const dbPromise = openDB<NotesDB>("db-note", 1, {
        upgrade(db) {
            db.createObjectStore("notes", { keyPath: 'id' });
        }
    })


