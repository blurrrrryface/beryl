import ProductCard from "../productPage/ProductCard";
import ProductList from "../productPage/ProductList";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import { useState, useEffect } from "react";

export default function MiuMiuCollection() {
  const [miumiuProducts, setMiumiuProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fetchItems = async () => {
    setLoading(true);
    setError(null);

    const params = new URLSearchParams({
      search: "Miu Miu",
      limit: "6",
      offset: "0",
      isSale: "false",
    });

    try {
      const response = await fetch(`/api/v0.1.0/get_item_card?${params}`);

      if (!response.ok) {
        throw new Error(`Unable to fetch items: ${response.status}`);
      }

      const data = await response.json();
      console.log("recieved items: ", data);
      setMiumiuProducts(data.item_card_slice);
    } catch (error) {
      console.error("items fetch failed", error);
      setError("unable to fetch items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  if (loading) {
    return <p className="flex text-8xl justify-center">Loading...</p>;
  }

  if (error) {
    return <p className="flex text-8xl justify-center">{error}</p>;
  }

  const items = miumiuProducts.map((item) => ({
    product_id: item.product_id,
    variant_id: item.variant_id,
    name: item.name,
    brand: item.brand,
    img_name: item.img_name,
    base_price: item.old_price,
  }));

  return (
    <section className="relative w-full text-[#203340] bg-[#FFC3CB]">
      <img
        src="/bannerMiuMiu.png"
        alt="New MiuMiu Collection"
        className="absolute inset-0 object-cover w-full h-175"
      />
      <div className="relative z-10 w-full py-1">
        <img src="/MiuMiu.png" />
        <div className="flex justify-between items-center mb-60">
          <p className="text-6xl font-bold mx-2 -mt-20">NEW COLLECTION</p>

          <button className="text-[#FFC8D0] bg-[#203340] w-125 h-22 text-3xl font-semibold hover:text-[#203340] hover:bg-[#FFC8D0] transition cursor-pointer">
            VIEW MORE
          </button>
        </div>
        <ProductList theme="miumiu" products={items}></ProductList>
      </div>
    </section>
  );
}
