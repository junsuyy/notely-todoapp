import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import DialogNote from "@/components/layout/Dialog";
import { Note } from "@/types/Note";
import { Spinner } from "@/components/ui/spinner";
import { useState } from "react";

type DashboardProps = {
  notes: Note[];
  addNote: (
    params: Omit<Note, "id" | "created_at" | "updated_at">,
  ) => Promise<void>;
  loading: boolean;
  handlerOnEdit: (params: Note) => void;
  removeNote: (params: string) => Promise<void>;
  rubahWarna: (params: string | null) => void;
  rubahWarnaTag: (params: string | null) => void;
};

const Dashboard = ({
  notes,
  addNote,
  loading,
  handlerOnEdit,
  removeNote,
  rubahWarna,
  rubahWarnaTag,
}: DashboardProps) => {
  // Date Calender
  const [date, setDate] = useState<Date | undefined>(new Date());
  // filter state
  const [priorityTask, setPriorityTask] = useState<string>("all");

  // filter handler
  const handlerFilter = (params: string) => {
    if (params === "all") {
      setPriorityTask("all");
    } else if (params === "high") {
      setPriorityTask("high");
    } else if (params === "medium") {
      setPriorityTask("medium");
    } else if (params === "low") {
      setPriorityTask("low");
    }
  };

  // filter
  let filteredNotes;

  // filtering
  if (priorityTask === "all") {
    // filter
    filteredNotes = notes.filter((n) => {
      // filter all
      const allTask = notes;

      // filter with calender
      const filterTanggal = n.created_at.getDate() === date?.getDate();

      // return all
      return allTask && filterTanggal;
    });
  } else {
    // filter
    filteredNotes = notes.filter((n) => {
      // filter high, medium, low
      const filterButton = n.priority === priorityTask;

      // filter with calender
      const filterTanggal = n.created_at.getDate() === date?.getDate();

      // return all
      return filterButton && filterTanggal;
    });
  }

  // content
  let content;

  if (notes.length > 0) {
    content = filteredNotes.map((note) => (
      <div
        key={note.id}
        id="content"
        className="flex flex-col gap-2 p-5 border-0 border-gray-500 rounded-2xl shadow-md"
      >
        <button type="button" onClick={() => handlerOnEdit(note)}>
          <h1 className="text-lg text-left font-black line-clamp-1">
            {note.title}
          </h1>
          <p className="text-sm text-left font-extralight line-clamp-1">
            {note.content}
          </p>
        </button>
        <div
          id="icon-content"
          className="flex justify-between items-center gap-2 pt-4 border-t"
        >
          <div id="badge-content" className="flex flex-col gap-3">
            <div id="atas" className="flex gap-2">
              <Badge className={`capitalize ${rubahWarna(note.priority)}`}>
                {note.priority}
              </Badge>
              <Badge className={`capitalize ${rubahWarnaTag(note.category)}`}>
                {note.category}
              </Badge>
              <Badge variant="outline">
                {note.created_at.toLocaleDateString("en-US")}
              </Badge>
            </div>

            <Badge className="bg-purple-400">
              Updated: {note.updated_at.toLocaleDateString("en-US")}
            </Badge>
          </div>
          <button
            onClick={() => removeNote(note.id)}
            type="button"
            id="trash-icon"
            className="p-2 rounded-2xl bg-red-500 hover:bg-red-900"
          >
            <Trash className="text-primer" size="15" />
          </button>
        </div>
      </div>
    ));
  } else if (loading) {
    content = (
      <div className="flex justify-center items-center h-full">
        <Spinner className="size-8" />
      </div>
    );
  } else {
    content = (
      <div className="text-center pt-10">
        <h1>No notes yet. Start capturing your thoughts!</h1>
      </div>
    );
  }

  return (
    <div className="flex flex-col p-6 gap-5 scroll-smooth">
      {/* calender start */}
      <div
        id="calender"
        className="flex justify-center items-center pb-10 border-b border-b-textBlack"
      >
        <Calendar
          mode="single"
          className="rounded-lg border [--cell-size:--spacing(11)] bg-textBlack text-primer"
          onSelect={setDate}
        />
      </div>
      {/* calender end */}

      {/* menu start */}
      <div id="menu" className="flex flex-wrap gap-3">
        <Button
          className="p-4 text-sm hover:bg-textBlack hover:text-primer cursor-pointer focus:bg-textBlack focus:text-primer"
          variant="outline"
          onClick={() => handlerFilter("all")}
          type="button"
        >
          All Task
        </Button>
        <Button
          className="p-4 text-sm hover:bg-textBlack hover:text-primer cursor-pointer focus:bg-red-500 focus:text-primer"
          variant="outline"
          onClick={() => handlerFilter("high")}
          type="button"
        >
          High
        </Button>
        <Button
          className="p-4 text-sm hover:bg-textBlack hover:text-primer cursor-pointer focus:bg-amber-500 focus:text-primer"
          variant="outline"
          onClick={() => handlerFilter("medium")}
          type="button"
        >
          Medium
        </Button>
        <Button
          className="p-4 text-sm hover:bg-textBlack hover:text-primer cursor-pointer focus:bg-green-500 focus:text-primer"
          variant="outline"
          onClick={() => handlerFilter("low")}
          type="button"
        >
          Low
        </Button>
      </div>
      {/* menu end */}

      {/* card content start */}
      <div id="card-content" className="grid grid-cols-1 gap-2 p-2">
        {/* content start */}
        {content}
        {/* content end */}
      </div>
      {/* card content end */}

      <div className="sticky bottom-0 right-0 left-0 w-full pb-5">
        <DialogNote addNotes={addNote} />
      </div>
      {/* button add end */}
    </div>
  );
};

export default Dashboard;
