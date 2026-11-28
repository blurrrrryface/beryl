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
      <div className="mx-9 my-18">
        <h1 className="text-[40px] font-semibold mb-4">{title}</h1>
        <div className="flex items-center justify-between">
          <div className="flex justify-between gap-6 items-center">
            <p>Sort by:</p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition"
            >
              <option value="">Default</option>
              <option value="priceLow">Low price</option>
              <option value="priceHigh">High price</option>
            </select>

            <p>Color:</p>
            <select
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition"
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
          </div>

          <p>
            Showing <span className="font-semibold">{products.length}</span>{" "}
            results from total <span className="font-semibold">{total}</span>
          </p>
        </div>
      </div>

      <ProductList products={products}></ProductList>

      <div className="w-full flex justify-center mt-18 mb-32">
        <button
          className="h-11 w-100 bg-black rounded-4xl disabled:opacity-50 disabled:cursor-not-allowed text-white hover:bg-beryl transition cursor-pointer"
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
