import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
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

type AddNotesProps = {
  addNotes: (param: Omit<Note, "id" | "created_at" | "updated_at">) => void;
};

const DialogNote = ({ addNotes }: AddNotesProps) => {
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [category, setCategory] = useState<string | null>("");
  const [priority, setPriority] = useState<string | null>("");
  const [error, setError] = useState<string>("");
  const [open, setOpen] = useState(false);

  // toast
  const { showToast } = useToast();

  const resetForm = () => {
    // set kosong semua
    setTitle("");
    setContent("");
    setCategory("");
    setPriority("");
    setError("");
  };

  const handlerAddNote = async (e: React.FormEvent<HTMLFormElement>) => {
    // e.prevent default
    e.preventDefault();

    // cek kondisi
    if (title.trim() === "" || content.trim() === "") {
      setError("*Please fill in completely.");
    } else if (category === "" || priority === "") {
      setError("*Please fill in completely.");
    } else {
      try {
        await addNotes({ title, content, category, priority });
        setOpen(false);
        resetForm();
      } catch (e) {
        setError("*Failed to save");
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button className="p-5 w-full rounded-full hover:bg-gray-200 shadow-2xl">
            <Plus />
          </Button>
        }
      />
      <DialogContent>
        <form onSubmit={handlerAddNote}>
          <DialogHeader>
            <DialogTitle className="font-bold text-lg underline pb-5 ">
              Add New Note
            </DialogTitle>
          </DialogHeader>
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
              placeholder="Level"
              value={priority}
              title="Level"
              onValueChange={setPriority}
            />
            <SelectLevel
              listItems={Tag}
              placeholder="Tag"
              value={category}
              title="Tag"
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
                  onClick={() => resetForm()}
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
              onClick={() => showToast("success", "Berhasil Membuat Note")}
            >
              Save
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default DialogNote;
