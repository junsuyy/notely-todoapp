import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "../ui/textarea";

import SelectLevel from "./SelectLevel";
import { Level } from "@/types/Level";
import { Tag } from "@/types/Tag";

const DialogNote = () => {
  return (
    <Dialog>
      <form action="">
        <DialogTrigger
          render={
            <Button className="p-8 rounded-4xl hover:bg-gray-200">
              <Plus />
            </Button>
          }
        />
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-bold text-lg underline ">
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
              ></Textarea>
            </Field>
            <Field></Field>
          </FieldGroup>
          <div className="flex justify-evenly items-center gap-3">
            <SelectLevel listItems={Level} title="Level" />
            <SelectLevel listItems={Tag} title="Tag" />
          </div>
          <div className="flex justify-end gap-3">
            <Button
              className="w-30 hover:bg-red-600 hover:text-white"
              variant="outline"
            >
              Cancel
            </Button>
            <Button className="w-30 hover:bg-gray-500 ">Save</Button>
          </div>
        </DialogContent>
      </form>
    </Dialog>
  );
};

export default DialogNote;
