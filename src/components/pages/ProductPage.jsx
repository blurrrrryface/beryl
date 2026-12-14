import { BsHeart, BsChevronRight, BsChevronDown } from "react-icons/bs";
import ProductList from "../features/productPage/ProductList";
import DrawDetailsPage from "../features/productPage/DrawDetailsPage";
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { getFinalPrice, getItem } from "../../api/catalog";
import { useCart } from "../../context/CartContext";

export default function ProductPage() {
  const { productId, variantId } = useParams();

  return (
    <ProductPageContent
      key={`${productId}-${variantId}`}
      productId={productId}
      variantId={variantId}
    />
  );
}

function ProductPageContent({ productId, variantId }) {
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useCart();
  const [limit, setLimit] = useState(4);
  const product = getItem(productId, variantId);
  const availableSizes = Object.keys(
    product?.main_item?.size_to_quantity ?? {},
  );
  const [size, setSize] = useState(availableSizes[0] ?? "");
  const [added, setAdded] = useState(false);

  if (!product || !product.main_item) {
    return (
      <p className="flex text-2xl sm:text-4xl lg:text-8xl justify-center">
        Product not found
      </p>
    );
  }

  const { main_item, variant_of_items = [], same_item = [] } = product;
  const images = main_item.img_names ?? [];
  const { hasDiscount, finalPrice, oldPrice } = getFinalPrice(main_item);

  const nextImageIndex =
    images.length > 0 ? (activeImage + 1) % images.length : 0;

  const currentStock = main_item.size_to_quantity?.[size] ?? 0;

  return (
    <div>
      <div className="w-full px-4 md:px-6 lg:px-9 text-black">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="w-full lg:flex-1 min-w-0">
            {/*active img*/}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
              <img
                src={images[activeImage]}
                alt={main_item.name}
                className="w-full aspect-3/4 object-cover"
              ></img>
              <img
                src={images[nextImageIndex]}
                alt={main_item.name}
                className="w-full aspect-3/4 object-cover hidden md:block"
              ></img>
            </div>

            {/*mapping thumbnails*/}
            <div className="flex justify-start sm:justify-center gap-4 h-full pt-6 overflow-x-auto pb-6">
              {images.map((image, index) => (
                <img
                  onClick={() => {
                    setActiveImage(index);
                  }}
                  key={`${image}-${index}`}
                  src={image}
                  alt={`${product.main_item.name} ${index + 1}`}
                  className="w-16 h-22 sm:w-20 sm:h-28 lg:w-24 lg:h-32 shrink-0 object-cover cursor-pointer hover:shadow-[0_0_30px_0px_rgba(47,177,141,0.9)] transition"
                ></img>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-md shrink-0 lg:border lg:border-gray-300 p-5 sm:p-6 lg:p-9">
            <div className="flex items-center gap-2">
              <img src="/image 74.png" />
              <BsChevronRight className="text-[20px]" />
            </div>

            <h2 className="text-xl font-semibold my-2">{main_item.brand}</h2>
            <h3 className="text-xl my-2">{main_item.name}</h3>
            <p className="mt-8">Color: {main_item.color}</p>
            <div className="flex flex-wrap gap-2 mb-4 mt-2">
              {variant_of_items != null &&
                variant_of_items.map((variant) => (
                  <Link
                    to={`/product/${variant.product_id}/${variant.variant_id}`}
                    key={variant.variant_id}
                    className="w-16 h-16 block overflow-hidden"
                  >
                    <img
                      src={`/${variant.ImgName}`}
                      alt="product color variant"
                      className="opacity-50
                    hover:opacity-100
                    transition-opacity w-full h-full object-cover"
                    ></img>
                  </Link>
                ))}
            </div>
            <div className="mt-6 lg:mt-12 mb-2 flex justify-between">
              <label className="w-full">
                Size:
                <div className="relative">
                  <select
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full appearance-none mt-2 px-6 py-2 bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition cursor-pointer hover:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)]"
                  >
                    {Object.entries(main_item.size_to_quantity).map(
                      ([size]) => (
                        <option value={size} key={size}>
                          {size}
                        </option>
                      ),
                    )}
                  </select>
                  <BsChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-0.5 text-sm" />
                </div>
              </label>
            </div>

            {currentStock > 0 && currentStock < 2 ? (
              <p className="text-[14px] text-red-500 mt-2">
                Only {currentStock} left
              </p>
            ) : null}

            {hasDiscount ? (
              <h1 className="mt-4 mb-2 text-2xl font-semibold text-red-800">
                ${finalPrice}
                <span className="text-gray-400 line-through ml-2 font-normal">
                  ${oldPrice}
                </span>
              </h1>
            ) : (
              <h1 className="mt-4 mb-2 text-2xl font-semibold">
                ${finalPrice}
              </h1>
            )}

            <div className="flex items-center gap-2">
              <button
                className="h-11 bg-black rounded-4xl w-full text-white enabled:hover:bg-beryl disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
                onClick={() => {
                  const res = addToCart(main_item, size);
                  if (res.ok) {
                    setAdded(true);
                    setTimeout(() => setAdded(false), 1500);
                  }
                }}
                disabled={currentStock <= 0}
              >
                {currentStock <= 0
                  ? "Out of stock"
                  : added
                    ? "Added to cart"
                    : "Add to cart"}
              </button>
              <button className="bg-white p-3.5 border  border-gray-300 rounded-4xl hover:bg-beryl hover:border-white cursor-no-drop">
                <BsHeart className="text-gray-300" />
              </button>
            </div>
            <hr className="border-t border-gray-300 my-6" />
            <div className="flex flex-col gap-4">
              <DrawDetailsPage product={main_item} />
            </div>
          </div>
        </div>

        <h1 className="mt-10">YOU MAY ALSO LIKE</h1>
        <hr className="border-t border-gray-300 my-4" />
      </div>
      <ProductList products={same_item.slice(0, limit)} />
      <div className="flex justify-center px-4 mb-10">
        <button
          className="h-11 w-full max-w-sm bg-black rounded-4xl disabled:opacity-50 disabled:cursor-not-allowed text-white enabled:hover:bg-beryl transition cursor-pointer"
          type="button"
          onClick={() => setLimit((prev) => prev + 12)}
          disabled={limit >= same_item.length}
        >
          View more
        </button>
      </div>
    </div>
  );
}
