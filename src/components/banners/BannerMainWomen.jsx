export default function BannerMainWomen() {
  return (
    <section className="relative h-screen w-full text-pink-700">
      <img
        src="/image 23.png"
        alt="New 2026 Collection"
        className="absolute inset-0 object-cover w-full h-full"
      />
      <div className="relative z-10 w-270 h-full">
        <h1 className="text-9xl font-semibold">
          A FLASH OF SILK IN THE DARK HALLWAY
        </h1>
        <div className="flex justify-start gap-5 items-center mt-42">
          <p className=" w-100 text-6xl font-semibold">NEW 2026 COLLECTION</p>
          <button className="bg-pink-700 text-amber-950 font-semibold w-80 h-20 text-2xl mt-7 hover:bg-pink-800 transition">
            SHOW MORE
          </button>
        </div>
      </div>
    </section>
  );
}
