import CartItem from "./CartItem";
import { useCart } from "../../../context/CartContext";

export default function CartList() {
  const { items, removeFromCart } = useCart();

  return (
    <div className="flex-1 border border-gray-300 px-6 py-2 text-black">
      <div className="grid grid-cols-[420px_180px_100px] gap-4 items-center font-semibold pb-2">
        <h1>Item</h1>
        <h1 className="text-center">Quantity</h1>
        <h1 className="text-right">Total</h1>
      </div>

      <ul>
        {items.map((item) => (
          <li key={item.cartKey}>
            <CartItem item={item} onRemove={removeFromCart} />
          </li>
        ))}
      </ul>

      {/* <ul>
        <li>
          <CartItem />
        </li>
        <li>
          <CartItem />
        </li>
        <li>
          <CartItem />
        </li>
        <li>
          <CartItem />
        </li>
      </ul> */}
    </div>
  );
}
