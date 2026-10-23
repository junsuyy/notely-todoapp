import { Link } from "react-router";
const NotFound = () => {
  return (
    <div className="flex flex-col gap-5 justify-center items-center h-screen">
      <h1 className="text-[clamp(1.3rem,4vw,2rem)] font-extrabold">
        😖Not Found Page!
      </h1>
      <Link
        to={"/AllNotes"}
        className="bg-[#5E5CE6] text-white p-3 w-30 flex justify-center text-xl font-bold rounded-2xl"
      >
        Back
      </Link>
    </div>
  );
};

export default NotFound;
