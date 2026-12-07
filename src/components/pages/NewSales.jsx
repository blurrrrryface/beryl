import ProductList from "../features/productPage/ProductList";
import { getItemCards } from "../../api/catalog";
import { useState } from "react";

export default function NewSales({ title, search = "", isSale }) {
  const [sort, setSort] = useState("");
  const [color, setColor] = useState("");
  const [limit, setLimit] = useState(12);

  const { items: products, total } = getItemCards({
    search: search,
    isSale: isSale,
    sort,
    color,
    limit,
  });

  return (
    <div className="w-full">
      <div className="px-4 md:px-6 pt-6 lg:pt-8 lg:px-9">
        <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-semibold mb-4">
          {title}
        </h1>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-between gap-3 sm:gap-6 items-center">
            <label className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
              <span>Sort by:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition w-full sm:w-auto cursor-pointer"
              >
                <option value="">Default</option>
                <option value="priceLow">Low price</option>
                <option value="priceHigh">High price</option>
              </select>
            </label>

            <label className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
              <span>Color:</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition w-full sm:w-auto cursor-pointer"
              >
                <option value="">All colors</option>
                <option value="black">Black</option>
                <option value="red">Red</option>
                <option value="green">Green</option>
                <option value="yellow">Yellow</option>
                <option value="blue">Blue</option>
                <option value="magenta">Magenta</option>
                <option value="cyan">Cyan</option>
                <option value="white">White</option>
              </select>
            </label>
          </div>

          <p>
            Showing <span className="font-semibold">{products.length}</span>{" "}
            results from total <span className="font-semibold">{total}</span>
          </p>
        </div>
      </div>

      <ProductList products={products}></ProductList>

      <div className="w-full flex justify-center px-4 mt-8 mb-14 lg:mt-18 lg:mb-32">
        <button
          className="h-11 w-full max-w-sm bg-black rounded-4xl disabled:opacity-50 disabled:cursor-not-allowed text-white enabled:hover:bg-beryl transition cursor-pointer"
          type="button"
          onClick={() => setLimit((prev) => prev + 12)}
          disabled={products.length >= total}
        >
          Show more
        </button>
      </div>
    </div>
  );
}
