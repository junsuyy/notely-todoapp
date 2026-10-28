import { useState, useEffect } from "react";
import { Note } from "../types/Note";
import { getNotes, saveNote, deleteNote } from "@/database/notesRepo";

const useNotes = () => {
  // state
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // read data
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const result = await getNotes();
        if (!cancelled) {
          setNotes(result);
        }
      } catch (e) {
        if (!cancelled) {
          if (e instanceof Error) {
            setError(e.message);
          } else {
            setError("Gagal Memuat Data!");
          }
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  // add note
  const addNote = async (
    save: Omit<Note, "id" | "created_at" | "updated_at">,
  ) => {
    const id = crypto.randomUUID();
    const newDate = new Date();

    const newNote = {
      id: id,
      title: save.title,
      content: save.content,
      created_at: newDate,
      updated_at: newDate,
      category: save.category,
      priority: save.priority,
    };

    const saved = await saveNote(newNote);
    setNotes((prev) => [saved, ...prev]);
  };

  // update note
  const updateNote = async (updateNotes: Note) => {
    const saved = await saveNote(updateNotes);
    setNotes((prev) => prev.map((n) => (n.id === saved.id ? saved : n)));
  };

  // remove note
  const removeNote = async (id: string) => {
    await deleteNote(id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return {
    notes,
    loading,
    error,
    addNote,
    updateNote,
    removeNote,
  };
};

export default useNotes;
