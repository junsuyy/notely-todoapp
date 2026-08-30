import { useState } from "react";
import type { Note } from "../types/note";

const useNotes = () => {
  let id = crypto.randomUUID();
  let newDate = new Date();
  const options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
  };
  const date = newDate.toLocaleDateString("en-US", options);

  const [notes, setNotes] = useState<Note[]>([]);

  const handlerAddNotes = (title: string, content: string) => {
    const addNewNote: Note = {
      id: id,
      title: title,
      content: content,
      date: date,
    };
    setNotes([...notes, addNewNote]);
  };

  const updateNotes = (id: string, title: string, content: string) => {
    setNotes(
      notes.map((note) => {
        if (note.id === id) {
          return { ...note, title, content };
        } else {
          return note;
        }
      }),
    );
  };

  const deleteNotes = (id: string) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return {
    notes,
    handlerAddNotes,
    updateNotes,
    deleteNotes,
  };
};

export default useNotes;
