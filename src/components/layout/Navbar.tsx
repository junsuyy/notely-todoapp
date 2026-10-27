import { useState } from "react";
import { cn } from "@/utils/cn";
import { Badge } from "@/components/ui/badge";

const Navbar = () => {
  const [date] = useState(new Date());
  // const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
  // const day = date.toLocaleDateString("en-US", { day: "numeric" });
  // const month = date.toLocaleDateString("en-US", { month: "short" });
  // const year = date.getFullYear();
  const hours = date.getHours();
  let greeting;
  if (hours >= 1 && hours <= 10) {
    greeting = "Morning";
  } else if (hours >= 11 && hours <= 15) {
    greeting = "Afternoon";
  } else if (hours >= 16 && hours <= 18) {
    greeting = "Evening";
  } else {
    greeting = "Night";
  }

  return (
    <div className={cn("flex flex-col gap-5 p-6 justify-center")}>
      <div
        id="title"
        className="flex justify-start gap-2 pb-5 pt-5 border-b border-b-primer"
      >
        <h1 className="text-3xl font-extrabold  text-textBlack">Notely</h1>
      </div>
      <div id="greeting" className="flex justify-between items-center">
        <h2>{`Hai, Good ${greeting}👋`}</h2>
        <Badge className="p-3">Have a Great Day ✌️</Badge>
      </div>
    </div>
  );
};

export default Navbar;
