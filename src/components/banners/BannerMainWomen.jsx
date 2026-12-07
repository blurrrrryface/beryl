import { Link } from "react-router-dom";
export default function BannerMainWomen() {
  return (
    <section className="relative min-h-[75vh] lg:min-h-screen overflow-hidden w-full text-pink-700">
      <img
        src="/image 23.png"
        alt="New 2026 Collection"
        className="object-[75%_center] md:object-[80%_center] absolute inset-0 object-cover w-full h-full"
      />
      <div className="relative z-10 w-full max-w-6xl px-4  h-full p-6  flex flex-col justify-between lg:min-h-screen">
        <h1 className="text-6xl sm:text-8xl lg:text-8xl xl:text-9xl font-semibold">
          A FLASH OF SILK IN THE DARK HALLWAY
        </h1>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-start gap-5 mt-8 md:mt-24">
          <p className=" w-fit max-w-sm text-2xl sm:text-4xl lg:text-6xl font-semibold">
            NEW 2026 COLLECTION
          </p>
          <Link
            to="/newSales"
            className="flex items-center justify-center bg-pink-700 text-amber-950 font-semibold w-full sm:w-80 h-14 md:h-20 lg:h-24 text-xl sm:text-2xl lg:text-2xl hover:bg-pink-800 transition cursor-pointer"
          >
            SHOW MORE
          </Link>
        </div>
      </div>
    </section>
  );
}
