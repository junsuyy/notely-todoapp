import Home from "./pages/Home";
import useNotes from "./hooks/useNotes";
import { Route, Routes, Navigate } from "react-router";
import NewNotes from "./pages/NewNotes";
import EditNotes from "./pages/EditNotes";
import NotFound from "./pages/NotFound";

function App() {
  const { notes, handlerAddNotes, updateNotes, deleteNotes } = useNotes();

  return (
    <>
      <Routes>
        {/* route to home and automaticly direct to /AllNotes */}
        <Route
          path="/"
          element={<Navigate to={"/AllNotes"}></Navigate>}
        ></Route>

        {/* route to /AllNotes */}
        <Route path="/AllNotes" element={<Home notes={notes} />}></Route>

        {/* route to /Favorites
        <Route path="/Favorites" element={<Home notes={notes} />}></Route> */}

        {/* route to /NewNotes */}
        <Route
          path="/NewNotes"
          element={<NewNotes addNote={handlerAddNotes} />}
        ></Route>

        {/* route to /Notes/:editNotes */}
        <Route
          path="/Notes/:editNotes"
          element={
            <EditNotes
              notes={notes}
              UpdateNotes={updateNotes}
              DeleteNotes={deleteNotes}
            />
          }
        ></Route>

        {/* route for not found page */}
        <Route path="/*" element={<NotFound />}></Route>
      </Routes>
    </>
  );
}

export default App;
