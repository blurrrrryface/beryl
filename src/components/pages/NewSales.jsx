import ProductList from "../features/productPage/ProductList";
import { useState, useEffect } from "react";
export default function NewSales({ title, search = "", isSale = false }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchItem = async () => {
    setLoading(true);
    setError(null);

    const params = new URLSearchParams({
      limit: "9",
      offset: "0",
      isSale: String(isSale),
    });

    if (search) {
      params.append("search", search);
    }

    try {
      const response = await fetch(`/api/v0.1.0/get_item_list`);

      if (!response.ok) {
        throw new Error(`http error: ${response.status}`);
      }

      const data = await response.json();
      console.log("received product: ", data);
      setProducts(data.item_card_slice ?? []);
    } catch (error) {
      console.error("item fetch failed", error);
      setError("Unable to fetch item");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItem();
  }, [search, isSale]);

  if (loading) {
    return <p className="flex text-8xl justify-center">Loading...</p>;
  }

  if (error) {
    return <p className="flex text-8xl justify-center">{error}</p>;
  }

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
