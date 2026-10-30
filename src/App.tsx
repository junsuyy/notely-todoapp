import { useState } from "react";
import Navbar from "./components/layout/Navbar";
import useNotes from "./hooks/useNotes";
import Dashboard from "./pages/Dashboard";
import { Note } from "./types/Note";
import DialogEditNote from "./components/layout/DialogEditNote";

function App() {
  const { notes, addNote, loading, updateNote, removeNote } = useNotes();
  const [selectedNotes, setSelectedNotes] = useState<Note | null>(null);
  const handlerOnEdit = (note: Note) => {
    setSelectedNotes(note);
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
      />
      {selectedNotes !== null && (
        <DialogEditNote
          key={selectedNotes.id}
          note={selectedNotes}
          onClose={() => setSelectedNotes(null)}
          updateNote={updateNote}
        />
      )}
    </>
  );
}

export default App;
