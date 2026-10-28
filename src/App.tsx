import Navbar from "./components/layout/Navbar";
import useNotes from "./hooks/useNotes";
import Dashboard from "./pages/Dashboard";

function App() {
  const { notes, addNote } = useNotes();

  return (
    <>
      <Navbar />
      <Dashboard notes={notes} addNote={addNote} />
    </>
  );
}

export default App;
