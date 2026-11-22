import CartList from "../features/cart/CartList";
import CartSummary from "../features/cart/CartSummary";

export default function Cart() {
  return (
    <main className="flex flex-col justify-between">
      <div className="w-full mx-auto px-9 py-8 flex items-start gap-6 ">
        <CartList />
        <CartSummary />
      </div>
    </main>
  );
}
