import CartList from "../features/cart/CartList";
import CartSummary from "../features/cart/CartSummary";

export default function Cart() {
  return (
    <div className="flex flex-col justify-between">
      <div className="w-full mx-auto px-4 md:px-6 lg:px-9 py-4 md:py-4 lg:py-8 flex items-start gap-6 flex-col lg:flex-row">
        <CartList />
        <CartSummary />
      </div>
    </div>
  );
}
