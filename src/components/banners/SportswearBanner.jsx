import { Link } from "react-router-dom";

export default function SportswearBanner() {
  return (
    <section className="relative w-full min-h-[70vh] overflow-hidden flex items-center lg:h-screen">
      <img
        src="/sports.png"
        className="object-[100%_center] absolute inset-0 w-full h-full object-cover"
        alt="sportswear collection"
      />
      <div className="absolute inset-0 w-full h-full bg-black/25 lg:bg-transparent"></div>
      <div className="relative z-10 w-full max-w-6xl px-4 md:px-6 lg:px-9 py-12 h-full flex flex-col justify-center">
        <h2 className="text-4xl sm:text-6xl lg:text-8xl text-white font-bold">
          ENDLESS MOTION PERFORMANCE WEAR
        </h2>
        <p className="text-white text-base sm:text-xl lg:text-2xl max-w-3xl mt-4 lg:mt-6">
          Elevate your movement and mindset. Explore a collection crafted to
          move with you, from workouts to wind-downs.
        </p>
        <Link
          to="/newSales"
          className=" flex justify-center items-center w-full sm:w-80 lg:w-125 h-14 lg:h-22 border font-semibold text-white mt-8 lg:mt-20 text-lg lg:text-2xl hover:bg-white hover:text-[#AA9BBF] transition cursor-pointer"
        >
          VIEW MORE
        </Link>
      </div>
    </section>
  );
}
