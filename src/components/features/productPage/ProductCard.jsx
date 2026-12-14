import { BsBag, BsCheckLg } from "react-icons/bs";
import { Link } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import { getFinalPrice } from "../../../api/catalog";
import { useState } from "react";

export default function ProductCard({ product = [], theme = "default" }) {
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const { finalPrice, oldPrice, hasDiscount } = getFinalPrice(product);
  const isMiuMiu = theme === "miumiu";
  const shadowClass = isMiuMiu
    ? "hover:shadow-[0_0_30px_0px_rgba(194,91,113,0.9)]"
    : "hover:shadow-[0_0_30px_0px_rgba(47,177,141,0.9)]";

  const iconHoverClass = isMiuMiu ? "hover:text-[#C25B71]" : "hover:text-beryl";
  return (
    <Link
      to={`/product/${product.product_id}/${product.variant_id}`}
      className="block h-full"
    >
      <article
        className={`h-full flex flex-col w-full rounded-2xl lg:rounded-[20px] pb-3 lg:pb-5 hover:-translate-y-2 transition bg-white ${shadowClass} cursor-pointer`}
      >
        {product.img_name ? (
          <img
            src={product.img_name}
            alt={product.name}
            className="w-full aspect-3/4 object-cover rounded-2xl lg:rounded-[20px]"
          ></img>
        ) : (
          <div>No img</div>
        )}

        <h2 className="text-base lg:text-[16px] font-bold mb-2.5 lg:mb-4 mt-2.5 mx-3 lg:mt-4 lg:mx-6 line-clamp-2">
          {product.name + " " + product.brand}
        </h2>
        <hr className="border-t border-gray-300 my-2.5 lg:my-4 mx-3 lg:mx-6 mt-auto" />
        <div className="flex justify-between items-center mx-3 lg:mx-6 text-base lg:text-[20px]">
          {hasDiscount ? (
            <p className="text-red-800 font-semibold">
              ${finalPrice}
              <span className="text-gray-400 line-through ml-2 font-normal">
                ${oldPrice}
              </span>
            </p>
          ) : (
            <p>
              <span>$</span>
              {finalPrice}
            </p>
          )}

          {added ? (
            <BsCheckLg className={isMiuMiu ? "text-[#C25B71]" : "text-beryl"} />
          ) : (
            <BsBag
              className={`cursor-pointer ${iconHoverClass} transition`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();

                const firstAvailableSize = Object.entries(
                  product.size_to_quantity ?? {},
                ).find(([, quantity]) => quantity > 0)?.[0];
                if (!firstAvailableSize) return;

                const res = addToCart(product, firstAvailableSize);
                if (res?.ok) {
                  setAdded(true);
                  setTimeout(() => setAdded(false), 600);
                }
              }}
            />
          )}
        </div>
      </article>
    </Link>
  );
}
