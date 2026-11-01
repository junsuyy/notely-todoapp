import { useState } from "react";
import Navbar from "./components/layout/Navbar";
import useNotes from "./hooks/useNotes";
import Dashboard from "./pages/Dashboard";
import { Note } from "./types/Note";
import DialogEditNote from "./components/layout/DialogEditNote";
import { Toaster } from "./components/ui/toast";

function App() {
  const { notes, addNote, loading, updateNote, removeNote } = useNotes();
  const [selectedNotes, setSelectedNotes] = useState<Note | null>(null);
  const handlerOnEdit = (note: Note) => {
    setSelectedNotes(note);
  };

  // rubahWarnaLevel
  const rubahWarna = (priority: string | null) => {
    switch (priority) {
      case "high":
        return "bg-red-500";
      case "medium":
        return "bg-amber-500";
      case "low":
        return "bg-green-500";
    }
  };

  // rubahWarnTag
  const rubahWarnaTag = (category: string | null) => {
    switch (category) {
      case "ide":
        return "bg-purple-600";
      case "todo":
        return "bg-blue-600";
      case "note":
        return "bg-slate-600";
      case "jurnal":
        return "bg-pink-600";
      case "work":
        return "bg-cyan-600";
      case "task":
        return "bg-indigo-600";
    }
  };

  return (
    <>
      <Navbar />
      <Dashboard
        notes={notes}
        addNote={addNote}
        loading={loading}
        handlerOnEdit={handlerOnEdit}
        removeNote={removeNote}
        rubahWarna={rubahWarna}
        rubahWarnaTag={rubahWarnaTag}
      />
      {selectedNotes !== null && (
        <DialogEditNote
          key={selectedNotes.id}
          note={selectedNotes}
          onClose={() => setSelectedNotes(null)}
          updateNote={updateNote}
        />
      )}
      <Toaster />
    </>
  );
}

export default App;
