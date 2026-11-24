import ProductList from "../features/productPage/ProductList";
import { getItemCards } from "../../api/catalog";

export default function NewSales({ title, search = "", isSale = false }) {
  const { items: products } = getItemCards({
    search: search,
    isSale: isSale,
    limit: 12,
  });

  return (
    <div className="w-full">
      <div className="mx-9 my-18">
        <h1 className="text-[40px] font-semibold mb-4">{title}</h1>
        <div className="flex items-center justify-between">
          <div className="flex justify-between gap-6 items-center">
            <p>Sort by:</p>
            <select className="bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition">
              <option value="priceLow">Low price</option>
              <option value="priceHigh">High price</option>
              <option value="new">New</option>
            </select>

            <p>Color:</p>
            <select className="bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition">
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
            results from total <span className="font-semibold">127</span>
          </p>
        </div>
      </div>

      <ProductList products={products}></ProductList>

      <div className="w-full flex justify-center mt-18 mb-32">
        <button
          className="h-11 w-100 bg-black rounded-4xl text-white hover:bg-beryl transition cursor-pointer"
          type="button"
        >
          Show more
        </button>
      </div>
    </div>
  );
}
