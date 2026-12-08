import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-black min-h-screen w-full flex flex-col justify-center items-center px-4 py-12 text-center">
      <h1 className="text-xs sm:text-sm mb-4">PAGE NOT FOUND...</h1>
      <div
        className="flex items-center justify-center gap-2 sm:gap-4 my-2 select-none"
        aria-label="404"
      >
        <p className="text-8xl sm:text-[140px] lg:text-[180px] font-semibold leading-none">
          4
        </p>
        <img
          src="/brokenBeryl.webp"
          className="h-20 sm:h-32 lg:h-40 w-auto object-contain"
          alt="broken beryl"
        />
        <p className="text-8xl sm:text-[140px] lg:text-[180px] font-semibold leading-none">
          4
        </p>
      </div>
      <p className="text-sm sm:text-base mt-8">Something's missing.</p>
      <p className="text-sm sm:text-base mt-2 mb-6">
        This page is missing or you assembled the link incorrectly.
      </p>
      <Link
        to="/"
        className="flex justify-center items-center h-11 w-full max-w-sm bg-black rounded-4xl text-white hover:bg-beryl transition cursor-pointer"
      >
        Home page
      </Link>
    </div>
  );
}
