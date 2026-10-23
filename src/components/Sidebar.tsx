import { NavLink } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileLines } from "@fortawesome/free-regular-svg-icons";
// import { faStar } from "@fortawesome/free-regular-svg-icons";

const SideBarNav = () => {
  return (
    <div
      id="sidebar"
      className="hidden sm:flex flex-col gap-7 w-64 border-r border-[#E2E2E7] p-5"
    >
      {/* headline */}
      <div id="headline">
        <h1 className="font-bold text-4xl text-[#5E5CE6]">Notely</h1>
      </div>
      {/* quotes */}
      <div id="quotes">
        <h1 className="text-xl font-semibold">Library</h1>
        <h2 className="text-sm">Your thoughts, organized.</h2>
      </div>
      {/* navbar */}
      <div id="navbar" className="flex flex-col gap-2">
        <NavLink
          to="/AllNotes"
          className={({ isActive }) =>
            isActive
              ? "flex gap-3 p-2 items-center bg-[#E2E2E7] hover:bg-[#E2E2E7] rounded-lg"
              : "flex gap-3 p-2 items-center hover:bg-[#E2E2E7] rounded-lg"
          }
        >
          {" "}
          <FontAwesomeIcon icon={faFileLines} /> All Notes
        </NavLink>
        {/* <NavLink
          to="/Favorites"
          className={({ isActive }) =>
            isActive
              ? "flex gap-3 p-2 items-center bg-[#E2E2E7] hover:bg-[#E2E2E7] rounded-lg"
              : "flex gap-3 p-2 items-center hover:bg-[#E2E2E7] rounded-lg"
          }
        >
          {" "}
          <FontAwesomeIcon icon={faStar} /> Favorites
        </NavLink> */}
      </div>
    </div>
  );
};

export default SideBarNav;
