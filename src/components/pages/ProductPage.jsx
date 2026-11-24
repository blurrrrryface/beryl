import {
  BsHeart,
  BsChevronRight,
  BsChevronDown,
  BsHeartFill,
} from "react-icons/bs";
import ProductList from "../features/productPage/ProductList";
import DrawDetailsPage from "../features/productPage/DrawDetailsPage";
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getItem } from "../../api/catalog";

export default function ProductPage() {
  const { productId, variantId } = useParams();
  // const [product, setProduct] = useState(null);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  // const fetchItem = async () => {
  //   setLoading(true);
  //   setError(null);

  //   const params = new URLSearchParams({
  //     variant_id: variantId,
  //     product_id: productId,
  //   });

  //   try {
  //     const response = await fetch(`/api/v0.1.0/get_item?${params}`);

  //     if (!response.ok) {
  //       throw new Error(`http error: ${response.status}`);
  //     }

  //     const data = await response.json();
  //     console.log("received product: ", data);
  //     setProduct(data);
  //   } catch (error) {
  //     console.error("item fetch failed", error);
  //     setError("Unable to fetch item");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchItem();
  // }, [variantId, productId]);

  // if (loading) {
  //   return <p className="flex text-8xl justify-center">Loading...</p>;
  // }

  // if (error) {
  //   return <p className="flex text-8xl justify-center">{error}</p>;
  // }

  // if (!product?.main_item) {
  //   return <p className="flex text-8xl justify-center">Product not found</p>;
  // }

  useEffect(() => {
    setActiveImage(0);
  }, [productId, variantId]);

  const product = getItem(productId, variantId);

  if (!product.main_item) {
    return <p className="flex text-8xl justify-center">Product not found</p>;
  }

  const { main_item, variant_of_items = [], same_item = [] } = product;
  const images = main_item.img_names ?? [];

  const sameItems = Object.values(product.same_item).map((item) => ({
    product_id: item.product_id,
    variant_id: item.variant_id,
    name: item.name,
    brand: item.brand,
    img_name: item.img_name,
    base_price: item.old_price,
  }));

  const nextImageIndex =
    images.length > 0 ? (activeImage + 1) % images.length : 0;

  return (
    <main>
      <div className="w-full px-9 text-black">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="flex-1 min-w-0">
            {/*active img*/}
            <div className="grid grid-cols-2 gap-6 ">
              <img
                src={images[activeImage]}
                alt={main_item.name}
                className="w-full h-150 object-cover"
              ></img>
              <img
                src={images[nextImageIndex]}
                alt={main_item.name}
                className="w-full h-150 object-cover"
              ></img>
            </div>

            {/*mapping thumbnails*/}
            <div className="flex justify-center gap-4 h-full mt-6">
              {images.map((image, index) => (
                <img
                  onClick={() => {
                    setActiveImage(index);
                  }}
                  key={`${image}-${index}`}
                  src={image}
                  alt={`${product.main_item.name} ${index + 1}`}
                  className="w-24 h-32 object-cover cursor-pointer hover:shadow-[0_0_30px_0px_rgba(47,177,141,0.9)] transition"
                ></img>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-md shrink-0 border border-gray-300 p-9">
            <div className="flex items-center gap-2">
              <img src="/image 74.png" />
              <BsChevronRight className="text-[20px]" />
            </div>

            <h2 className="text-[20px] font-semibold my-2">
              {main_item.brand}
            </h2>
            <h3>{main_item.name}</h3>
            <p className="mt-8">Color: {main_item.color}</p>
            <div className="w-16 h-16 flex gap-2 mb-4 mt-2">
              {variant_of_items != null &&
                variant_of_items.map((variant) => (
                  <Link
                    to={`/product/${variant.product_id}/${variant.variant_id}`}
                  >
                    <img
                      key={variant.variant_id}
                      src={`/${variant.ImgName}`}
                      alt="product color variant"
                      className="opacity-50
                    hover:opacity-100
                    transition-opacity"
                    ></img>
                  </Link>
                ))}
            </div>
            <div className="mt-12 mb-2 flex justify-between">
              <label className="w-full">
                Size:
                <select className="w-full mt-2 px-6 py-2 bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition cursor-pointer hover:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)]">
                  {Object.entries(main_item.size_to_quantity).map(([size]) => (
                    <option value={size} key={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <p className="text-[14px] text-red-500 mt-2">Only 1 left</p>

            <h1 className="mt-4 mb-2 text-2xl font-semibold">
              ${main_item.base_price}
            </h1>
            <div className="flex items-center gap-2">
              <button className="h-11 bg-black rounded-4xl w-full text-white hover:bg-beryl transition cursor-pointer">
                Add to cart
              </button>
              <button className="bg-white p-3.5 border  border-gray-300 rounded-4xl hover:bg-beryl hover:border-white">
                <BsHeart className="text-gray-300" />
              </button>
            </div>
            <hr className="border-t border-gray-300 my-6" />
            <div className="flex flex-col gap-4">
              <DrawDetailsPage />
              <DrawDetailsPage />
              <DrawDetailsPage />
            </div>
          </div>
        </div>

        <h1 className="mt-10">YOU MAY ALSO LIKE</h1>
        <hr className="border-t border-gray-300 my-4" />
        <ProductList products={sameItems} />
        <button>View more</button>
      </div>
    </main>
  );
}
