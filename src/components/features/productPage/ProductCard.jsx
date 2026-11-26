import { BsBag } from "react-icons/bs";
import { Link } from "react-router-dom";
import { useCart } from "../../../context/CartContext";

export default function ProductCard({ product = [], theme = "default" }) {
  const { addToCart } = useCart();
  const isMiuMiu = theme === "miumiu";
  const shadowClass = isMiuMiu
    ? "hover:shadow-[0_0_30px_0px_rgba(194,91,113,0.9)]"
    : "hover:shadow-[0_0_30px_0px_rgba(47,177,141,0.9)]";

  const iconHoverClass = isMiuMiu ? "hover:text-[#C25B71]" : "hover:text-beryl";

  return (
    <li className="list-none">
      <Link to={`/product/${product.product_id}/${product.variant_id}`}>
        <article
          className={`h-150 w-85 rounded-[20px] 
       hover:-translate-y-2 transition bg-white ${shadowClass} cursor-pointer`}
        >
          {product.img_name ? (
            <img
              src={product.img_name}
              alt={product.name}
              className="w-full h-115 object-cover rounded-[20px]"
            ></img>
          ) : (
            <div>No img</div>
          )}

          <h2 className="text-[16px] font-bold mt-4 mx-6">
            {product.name + " " + product.brand}
          </h2>
          <hr className="border-t border-gray-300 my-4 w-78 mx-auto" />
          <div className="flex justify-between gap-5 items-center mx-6 text-[20px]">
            <p>
              {" "}
              <span>$</span>
              {product.base_price}
            </p>
            <BsBag
              className={`cursor-pointer ${iconHoverClass} transition`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                const firstAvailableSize = Object.entries(
                  product.size_to_quantity ?? {},
                ).find(([, quantity]) => quantity > 0)?.[0];
                if (firstAvailableSize) {
                  addToCart(product, firstAvailableSize);
                }
              }}
            />
          </div>
        </article>
      </Link>
    </li>
  );
}
