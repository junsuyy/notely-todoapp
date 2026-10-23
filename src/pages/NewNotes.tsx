import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SideBarNav from "../components/Sidebar";
import { faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router";
import { useState } from "react";

type NewNotesProps = {
  addNote: (title: string, content: string) => void;
};

const NewNotes = ({ addNote }: NewNotesProps) => {
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [error, setError] = useState<string>("");

  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (content.trim() === "" || title.trim() === "") {
      e.preventDefault();
      setError("* The field cannot be empty.");
    } else {
      e.preventDefault();
      addNote(title, content);
      navigate("/AllNotes");
    }
  };

  return (
    // Wrapper start
    <div className="flex h-screen bg-[#FAF9FC]">
      {/* Sidebar start */}
      <SideBarNav />
      {/* Sidebar End */}

      {/* Main content start */}
      <main
        id="mainContent"
        className="w-full p-6 lg:p-20 flex flex-col gap-5 lg:gap-10 h-screen overflow-hidden"
      >
        <div className="flex gap-8 items-center">
          <Link to={"/AllNotes"}>
            <FontAwesomeIcon
              icon={faArrowLeftLong}
              className="text-xl lg:text-2xl text-[#5E5CE6] hover:text-[#6765EF] cursor-pointer"
            />
          </Link>

          <h1 className="text-[clamp(1rem,4vw,2rem)] font-semibold">
            Create New Note
          </h1>

          <h1 className="text-xs text-red-600">{error}</h1>
        </div>

        {/* form notes start */}
        <form onSubmit={handleSubmit}>
          {/* input title start */}
          <input
            type="text"
            placeholder="Note Title"
            className="w-full pt-5 pb-5 text-xl font-semibold border-b border-[#E2E2E7] outline-none"
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            value={title}
          />
          {/* input title end */}

          {/* input content start */}
          <textarea
            name=""
            id=""
            placeholder="Start typing your thoughts.."
            className="w-full h-80 mt-5 outline-none resize-none border-b border-[#E2E2E7]"
            onChange={(e) => {
              setContent(e.target.value);
            }}
            value={content}
          ></textarea>
          {/* input content end */}

          {/* button cancel and save start */}
          <div className="p-5 flex gap-10 justify-end">
            <button
              className="bg-[#5E5CE6] p-1 pl-3 pr-3 lg:p-3 lg:pl-5 lg:pr-5 text-white rounded-2xl lg:rounded-3xl cursor-pointer hover:bg-[#6765EF]"
              type="submit"
            >
              Save Note
            </button>
          </div>
          {/* button cancel and save end */}
        </form>
        {/* form notes end */}
      </main>
      {/* Main content end */}
    </div>
    // Wrapper
  );
};

export default NewNotes;
