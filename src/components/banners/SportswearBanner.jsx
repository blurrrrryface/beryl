export default function SportswearBanner() {
  return (
    <section className="relative w-full h-screen">
      <img
        src="/sports.png"
        className="absolute w-full h-screen object-cover"
      />
      <div className="relative z-10 w-300 h-full mx-9 flex flex-col justify-center">
        <h1 className="text-8xl text-white font-bold">
          ENDLESS MOTION PERFORMANCE WEAR
        </h1>
        <p className="text-white text-2xl w-230 mt-6">
          Elevate your movement and mindset. Explore a collection crafted to
          move with you, from workouts to wind-downs.
        </p>
        <button className="w-125 h-22 border font-semibold text-white mt-20 text-2xl hover:bg-white hover:text-[#AA9BBF] transition cursor-pointer">
          VIEW MORE
        </button>
      </div>
    </section>
  );
}
