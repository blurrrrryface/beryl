import ProductList from "../productPage/ProductList";
import { getItemCards } from "../../../api/catalog";
import { Link } from "react-router-dom";

export default function MiuMiuCollection() {
  const { items: miumiuProducts } = getItemCards({
    search: "Miu Miu",
    limit: 4,
  });

  return (
    <section className="relative w-full text-[#203340] bg-[#FFC3CB] overflow-hidden pb-4">
      <img
        src="/bannerMiuMiu.png"
        alt="New MiuMiu Collection"
        className="absolute inset-0 object-cover w-full h-80 sm:h-120 lg:h-175"
      />
      <div className="relative z-10 w-full py-1">
        <img src="/MiuMiu.png" className="w-full" alt="Miu Miu" />
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 px-4 md:px-6 lg:px-9 mb-10 lg:mb-60">
          <p className="text-3xl sm:text-5xl lg:text-6xl font-bold lg:-ml-6 lg:-mt-20">
            NEW COLLECTION
          </p>

          <Link
            to="/newSales"
            className="flex justify-center items-center text-[#FFC8D0] bg-[#203340] w-full lg:w-125 h-14 lg:h-22 text-xl lg:text-3xl font-semibold hover:text-[#203340] hover:bg-[#FFC8D0] transition cursor-pointer"
          >
            VIEW MORE
          </Link>
        </div>
        <ProductList theme="miumiu" products={miumiuProducts}></ProductList>
      </div>
    </section>
  );
}
