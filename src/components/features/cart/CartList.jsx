import { Link } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import { BsTrash, BsChevronDown } from "react-icons/bs";

export default function CartList() {
  const { items, removeFromCart, updateQuantity, updateSize } = useCart();
  if (items.length === 0)
    return (
      <div className="w-full lg:flex-1 min-w-0 py-16 px-6 flex flex-col items-center justify-center text-center gap-8">
        <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-semibold flex justify-center mt-10 md:mt-20">
          Your cart is empty
        </h2>
        <Link
          to="/all"
          className="inline-flex items-center justify-center h-11 px-8 bg-black
      text-white rounded-4xl hover:bg-beryl transition"
        >
          Show all items
        </Link>
      </div>
    );
  return (
    <div className="w-full lg:flex-1 min-w-0 md:border md:border-gray-300">
      <div className="hidden md:grid md:grid-cols-[120px_1fr_120px_90px_48px] gap-4 py-3 px-4 border-b border-gray-300">
        <span>Item</span>
        <span>Details</span>
        <span className="text-center">Quantity</span>
        <span className="text-center">Total</span>
        <span className="text-center">Action</span>
      </div>

      {items.map((item) => (
        <article
          key={item.cartKey}
          className="flex gap-4 border-b border-gray-200 last:border-b-0 md:grid md:grid-cols-[120px_1fr_120px_90px_48px] md:items-center p-4"
        >
          <div className="w-24 h-28 md:w-28 md:h-28 shrink-0">
            {item.img_name ? (
              <img
                src={item.img_name}
                alt={item.name}
                className="w-full h-full object-cover rounded-[20px]"
              />
            ) : (
              <div className="bg-gray-200 border border-dashed rounded-xl px-6 focus:border" />
            )}
          </div>
          <div className="flex-1 min-w-0 flex flex-col justify-between gap-2 md:contents">
            <div className=" align-left flex-col items-left">
              <h3 className="text-[20px] font-semibold mb-4">{item.name}</h3>
              <p className="my-1">Color: {item.color}</p>
              <label>
                Size:
                <div className="relative inline-block ml-2 mt-2">
                  <select
                    value={item.size}
                    onChange={(e) => updateSize(item.cartKey, e.target.value)}
                    className="appearance-none pl-4 pr-10 py-1 bg-white border rounded-4xl border-black placeholder:text-gray-300 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition cursor-pointer hover:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)]"
                  >
                    {Object.entries(item.availableSizes ?? {}).map(
                      ([size, qty]) => (
                        <option value={size} key={size} disabled={qty <= 0}>
                          {size} {qty <= 0 ? "(Out of stock)" : ""}
                        </option>
                      ),
                    )}
                  </select>
                  <BsChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm"></BsChevronDown>
                </div>
              </label>
            </div>

            <div className="flex items-center justify-between gap-2 md:contents">
              <div className="md:justify-self-center">
                <div className="align-center text-center">
                  <div className="inline-flex items-center justify-between w-24 sm:w-28 h-8 sm:h-9 px-3 border border-black rounded-full select-none">
                    <button
                      type="button"
                      disabled={item.quantity <= 1}
                      onClick={() =>
                        updateQuantity(item.cartKey, item.quantity - 1)
                      }
                      aria-label="Decrease quantity"
                      className="w-6 h-6 flex items-center justify-center leading-none cursor-pointer hover:text-beryl transition disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      -
                    </button>
                    <span className="mx-2">{item.quantity}</span>

                    <button
                      type="button"
                      disabled={item.quantity >= item.maxStock}
                      onClick={() =>
                        updateQuantity(item.cartKey, item.quantity + 1)
                      }
                      aria-label="Increase quantity"
                      className="w-6 h-6 flex items-center justify-center leading-none cursor-pointer hover:text-beryl transition disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="font-semibold md:text-center tabular-nums">
                <div className="align-center items-center text-center">
                  ${item.unitPrice * item.quantity}
                </div>
              </div>
              <div className="md:justify-self-center">
                <div className="align-center items-center text-center">
                  <button
                    onClick={() => removeFromCart(item.cartKey)}
                    className="py-2 px-4 rounded-4xl hover:text-beryl transition cursor-pointer"
                  >
                    <BsTrash />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
