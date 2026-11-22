import MarqueeModule from "react-fast-marquee";

// Если библиотека пришла как объект с полем .default, берем его, иначе используем напрямую
const Marquee = MarqueeModule.default || MarqueeModule;

export default function InfiniteMarquee() {
  return (
    <div className="my-2">
      <Marquee speed={50} pauseOnHover={true}>
        <img src="/image 16.png" className="mx-8" />
        <img src="/image 17.png" className="mx-8" />
        <img src="/image 18.png" className="mx-8" />
        <img src="/image 19.png" className="mx-8" />
        <img src="/image 20.png" className="mx-8" />
        <img src="/image 21.png" className="mx-8" />
        <img src="/image 22.png" className="mx-8" />
        <img src="/image 78.png" className="mx-8" />
      </Marquee>
    </div>
  );
}
