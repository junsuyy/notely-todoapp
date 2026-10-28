import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import DialogNote from "@/components/layout/Dialog";

const Dashboard = () => {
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
        />
      </div>
      {/* calender end */}

      {/* menu start */}
      <div id="menu" className="flex flex-wrap gap-3">
        <Button
          className="p-4 text-sm hover:bg-textBlack hover:text-primer cursor-pointer focus:bg-textBlack focus:text-primer"
          variant="outline"
        >
          All Task
        </Button>
        <Button
          className="p-4 text-sm hover:bg-textBlack hover:text-primer cursor-pointer focus:bg-textBlack focus:text-primer"
          variant="outline"
        >
          High
        </Button>
        <Button
          className="p-4 text-sm hover:bg-textBlack hover:text-primer cursor-pointer focus:bg-textBlack focus:text-primer"
          variant="outline"
        >
          Medium
        </Button>
        <Button
          className="p-4 text-sm hover:bg-textBlack hover:text-primer cursor-pointer focus:bg-textBlack focus:text-primer"
          variant="outline"
        >
          Low
        </Button>
      </div>
      {/* menu end */}

      {/* card content start */}
      <div
        id="card-content"
        className="grid grid-cols-1 gap-2 p-2 max-h-150 overflow-auto scrollbar-thin scrollbar-thumb-gray-50"
      >
        {/* content start */}
        <div
          id="content"
          className="flex flex-col gap-2 p-5 border-0 border-gray-500 rounded-2xl shadow-md"
        >
          <h1 className="text-lg font-black line-clamp-1">
            Meeting With Friends
          </h1>
          <p className="text-sm font-extralight line-clamp-2">
            I have Meeting with friends tommorow at 9.00 PM
          </p>
          <div
            id="icon-content"
            className="flex justify-between items-center gap-2 pt-4 border-t"
          >
            <div id="badge-content" className="flex gap-2">
              <Badge>High</Badge>
              <Badge className="bg-blue-600">Work Team</Badge>
              <Badge variant="outline">28, Oct</Badge>
            </div>
            <div
              id="trash-icon"
              className="p-2 rounded-2xl bg-red-500 hover:bg-red-900"
            >
              <Trash className="text-primer" size="15" />
            </div>
          </div>
        </div>
        {/* content end */}
      </div>
      {/* card content end */}

      {/* button add start */}

      <div className="fixed right-0 bottom-0 z-10 p-8">
        <DialogNote />
      </div>
      {/* button add end */}
    </div>
  );
};

export default Dashboard;
