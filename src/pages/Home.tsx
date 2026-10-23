import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSistrix } from "@fortawesome/free-brands-svg-icons";
import type { Note } from "../types/note";
import SideBarNav from "../components/Sidebar";
import { Link } from "react-router";
import { useState } from "react";

type HomeProps = {
  notes: Note[];
};

const Home = ({ notes }: HomeProps) => {
  const [search, SetSearchQUery] = useState<string>("");

  const filteredNotes = notes.filter((note) => {
    const query = search.toLowerCase();
    return (
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query)
    );
  });

  let content;

  if (notes.length === 0) {
    content = (
      <h1 className="flex h-64 justify-center items-center">
        No notes yet. Start capturing your thoughts!
      </h1>
    );
  } else if (filteredNotes.length === 0) {
    content = (
      <h1 className="flex h-64 justify-center items-center">
        No notes match your search.
      </h1>
    );
  } else {
    content = (
      <div className="grid grid-cols-1 overflow-y-auto gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ">
        {filteredNotes.map((note) => (
          <Link to={`/Notes/${note.id}`} key={note.id} id="content-card">
            {/* example card start */}
            <div
              key={note.id}
              className="bg-white shadow-md border border-[#E2E2E7] rounded-lg p-1 h-45 flex flex-col gap-4 cursor-pointer"
            >
              <div
                id="head-and-content"
                className="flex flex-col gap-4 p-4 flex-1 border-b border-[#E2E2E7]"
              >
                <h1
                  id="head"
                  className="text-lg font-semibold line-clamp-1 truncate"
                >
                  {note.title}
                </h1>
                <p
                  id="content-text-card"
                  className="line-clamp-2 whitespace-pre-line"
                >
                  {note.content}
                </p>
              </div>
              <div id="date" className="w-25 flex justify-center mb-3">
                <p className="text-xs">{note.date}</p>
              </div>
            </div>
            {/* example card end */}
          </Link>
        ))}
      </div>
    );
  }

  return (
    // Wrapper start
    <div className="flex h-screen bg-[#FAF9FC]">
      {/* Sidebar start */}
      <SideBarNav />
      {/* Sidebar End */}

      {/* Main content start */}
      <main
        id="mainContent"
        className="w-full p-6 flex flex-col gap-10 h-screen overflow-hidden"
      >
        <div
          id="mainHeader"
          className="block sm:flex sm:justify-between sm:items-center"
        >
          <div id="leftContent" className="left-10">
            <h1 className="text-[clamp(1.3rem,4vw,2rem)] font-semibold text-[#5E5CE6] sm:text-black">
              My Notes
            </h1>
            <h2 className="hidden sm:block text-md">
              Recent thoughts and captures
            </h2>
          </div>
          <div id="rightContent" className="sm:flex gap-3">
            <div id="inputField" className="flex items-center mt-5">
              <FontAwesomeIcon icon={faSistrix} className="absolute pl-3" />
              <input
                type="text"
                placeholder="Search notes..."
                className="border-b border-[#E2E2E7] p-2 w-55 sm:w-70 outline-none relative pl-10"
                value={search}
                onChange={(e) => {
                  SetSearchQUery(e.target.value);
                }}
              />
            </div>
            <Link
              to={"/NewNotes"}
              className="fixed bottom-6 right-6 z-20 lg:static bg-[#5E5CE6] flex justify-center items-center p-2 text-white rounded-4xl w-30 text-sm font-medium cursor-pointer hover:bg-[#6765EF]"
            >
              + New Note
            </Link>
          </div>
        </div>

        {content}
      </main>
      {/* Main content end */}
    </div>
    // Wrapper
  );
};

export default Home;
