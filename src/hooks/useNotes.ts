import { useState, useEffect } from "react";
import type { Note } from "../types/note";

const useNotes = () => {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem("notes");
    try {
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const handlerAddNotes = (title: string, content: string) => {
    const id = crypto.randomUUID();
    const newDate = new Date();
    const options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "short",
      year: "numeric",
    };
    const date = newDate.toLocaleDateString("en-US", options);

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
