import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "../ui/textarea";

import SelectLevel from "./SelectLevel";
import { Level } from "@/types/Level";
import { Tag } from "@/types/Tag";
import { useState } from "react";
import { Note } from "@/types/Note";
import useToast from "@/hooks/useToast";

type DialogEditNoteProps = {
  note: Note;
  onClose: () => void;
  updateNote: (params: Note) => Promise<void>;
};

const DialogEditNote = ({ note, onClose, updateNote }: DialogEditNoteProps) => {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [priority, setPriority] = useState(note.priority);
  const [category, setCategory] = useState(note.category);
  const [error, setError] = useState<string>();

  // toast
  const { showToast } = useToast();

  const handlerEditNote = async (e: React.FormEvent<HTMLFormElement>) => {
    // e.prevent default
    e.preventDefault();

    // cek kondisi
    if (title.trim() === "" || content.trim() === "") {
      setError("*Please fill in completely.");
    } else if (
      category === "" ||
      category === null ||
      priority === "" ||
      priority === null
    ) {
      setError("*Please fill in completely.");
    } else {
      try {
        await updateNote({ ...note, title, content, priority, category });
        onClose();
      } catch (e) {
        setError("*Failed to save");
      }
    }
  };

  return (
    <Dialog
      open={true}
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose();
      }}
    >
      <DialogTrigger
        render={
          <Button className="p-8 rounded-4xl hover:bg-gray-200">
            <Plus />
          </Button>
        }
      />
      <DialogContent>
        <form onSubmit={handlerEditNote}>
          <FieldGroup>
            <Field>
              <Label htmlFor="titlenote" className="font-bold text-lg">
                Title
              </Label>
              <Input
                id="titlenote"
                placeholder="Title.."
                className="rounded-lg h-12"
                onChange={(e) => setTitle(e.target.value)}
                value={title}
              ></Input>
            </Field>
            <Field>
              <Label htmlFor="note" className="font-bold text-lg">
                Note
              </Label>
              <Textarea
                id="note"
                placeholder="Typing your note..."
                className="h-75"
                onChange={(e) => setContent(e.target.value)}
                value={content}
              ></Textarea>
            </Field>
            <Field></Field>
          </FieldGroup>
          <div className="flex justify-evenly items-center gap-3">
            <SelectLevel
              listItems={Level}
              title="Level"
              placeholder="Level"
              value={priority}
              onValueChange={setPriority}
            />
            <SelectLevel
              listItems={Tag}
              title="Tag"
              placeholder="Tag"
              value={category}
              onValueChange={setCategory}
            />
          </div>
          <div id="error" className="text-sm text-red-600 pt-3 pl-1">
            {error}
          </div>
          <div className="flex justify-end gap-3 pt-5">
            <DialogClose
              render={
                <Button
                  className="w-30 hover:bg-red-600 hover:text-white"
                  variant="outline"
                >
                  Cancel
                </Button>
              }
            ></DialogClose>
            <Button
              className="w-30 hover:bg-gray-500"
              type="submit"
              onClick={() => showToast("success", "Berhasil Update Note")}
            >
              Save
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
export default DialogEditNote;
