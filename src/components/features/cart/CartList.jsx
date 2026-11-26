import { useCart } from "../../../context/CartContext";
import { BsTrash } from "react-icons/bs";

export default function CartList() {
  const { items, removeFromCart, updateQuantity, updateSize } = useCart();

  return (
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr>
          <th scope="item" className="py-3 px-4 align-left text-left">
            Item
          </th>
          <th scope="details" className="py-3 px-4 align-left text-left">
            Details
          </th>
          <th scope="qty" className="text-center">
            Quantity
          </th>
          <th scope="total" className="text-center">
            Total
          </th>
          <th scope="action" className="text-center">
            Action
          </th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.cartKey}>
            <td className="py-3 px-4 align-middle">
              {item.img_name ? (
                <img
                  src={item.img_name}
                  alt={item.name}
                  className="w-35 h-35 object-cover rounded-[20px]"
                />
              ) : (
                <div className="bg-gray-200 border border-dashed rounded-xl px-6 focus:border" />
              )}
            </td>

            <td className="py-3 px-4 align-left flex-col items-left">
              <h3 className="text-[20px] font-semibold mb-4">{item.name}</h3>
              <p className="my-1">Color: {item.color}</p>
              <label>
                Size:
                <select
                  value={item.size}
                  onChange={(e) => updateSize(item.cartKey, e.target.value)}
                  className="ml-2 mt-2 px-4  pb-1 bg-white border rounded-4xl border-black placeholder:text-gray-300 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition cursor-pointer hover:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)]"
                >
                  {Object.entries(item.availableSizes ?? {}).map(
                    ([size, qty]) => (
                      <option value={size} key={size} disavled={qty <= 0}>
                        {size} {qty <= 0 ? "(Out of stock)" : ""}
                      </option>
                    ),
                  )}
                </select>
              </label>
            </td>

            <td className="py-3 px-4 align-center text-center">
              <div className="inline-flex items-center justify-between w-28 h-9 px-3 border border-black rounded-full select-none">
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
            </td>
            <td className="py-3 px-4 align-center items-center text-center">
              ${item.unitPrice * item.quantity}
            </td>
            <td className="py-3 px-4 align-center items-center text-center">
              <button
                onClick={() => removeFromCart(item.cartKey)}
                className="py-2 px-4 rounded-4xl hover:text-beryl transition cursor-pointer"
              >
                <BsTrash />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
