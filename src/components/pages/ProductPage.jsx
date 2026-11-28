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
import { useCart } from "../../context/CartContext";

export default function ProductPage() {
  const { productId, variantId } = useParams();
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useCart();
  useEffect(() => {
    setActiveImage(0);
    const firstSize =
      Object.keys(
        getItem(productId, variantId)?.main_item?.size_to_quantity ?? {},
      )[0] ?? "";
    setSize(firstSize);
  }, [productId, variantId]);

  const product = getItem(productId, variantId);
  const availableSizes = Object.keys(
    product?.main_item?.size_to_quantity ?? {},
  );
  const [size, setSize] = useState(availableSizes[0] ?? "");

  if (!product || !product.main_item) {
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

  const currentStock = main_item.size_to_quantity?.[size] ?? 0;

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
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full mt-2 px-6 py-2 bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition cursor-pointer hover:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)]"
                >
                  {Object.entries(main_item.size_to_quantity).map(([size]) => (
                    <option value={size} key={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {currentStock > 0 && currentStock < 2 ? (
              <p className="text-[14px] text-red-500 mt-2">
                Only {currentStock} left
              </p>
            ) : null}

            <h1 className="mt-4 mb-2 text-2xl font-semibold">
              ${main_item.base_price}
            </h1>
            <div className="flex items-center gap-2">
              <button
                className="h-11 bg-black rounded-4xl w-full text-white hover:bg-beryl transition cursor-pointer"
                onClick={() => addToCart(main_item, size)}
              >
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
